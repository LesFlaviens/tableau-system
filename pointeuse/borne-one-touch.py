




"""iCHEF TIME TRUST V360 — pilote USB, TESTENFC, en ligne uniquement."""
import json
import queue
import re
import threading
import urllib.request
import urllib.error
from datetime import datetime

API = 'https://tableau-system.onrender.com/api/rh/nfc/v357'
PROOF = re.compile(r'https://staff\.ichef\.ch/#one-touch\?uid=([A-F0-9]{14})&ctr=([A-F0-9]{6})&mac=([A-F0-9]{16})', re.ASCII)
TOKEN = re.compile(r'[a-f0-9]{48}', re.ASCII)


def parse_ndef(raw):
    """Strictly one well-formed short URI record, no navigation."""
    if len(raw) < 6:
        raise ValueError('Badge illisible.')
    n = int.from_bytes(raw[:2], 'big')
    if not 5 <= n <= len(raw)-2:
        raise ValueError('Badge non conforme.')
    msg = raw[2:2+n]
    if msg[0] != 0xD1 or msg[1] != 1 or msg[2] != len(msg)-4 or msg[3] != 0x55:
        raise ValueError('Badge ONE TOUCH attendu.')
    prefix = {0: '', 4: 'https://'}.get(msg[4])
    if prefix is None:
        raise ValueError('Badge non conforme.')
    try:
        url = prefix + msg[5:].decode('ascii')
    except UnicodeError:
        raise ValueError('Badge non conforme.') from None
    m = PROOF.fullmatch(url)
    if not m:
        raise ValueError('Badge ONE TOUCH attendu.')
    return dict(zip(('uid', 'ctr', 'mac'), m.groups()))


def read_card(card):
    """NTAG 424 DNA standard Type 4 NDEF file E104, read in a single APDU."""
    connection = card.createConnection()
    connection.connect()
    def apdu(cmd):
        data, sw1, sw2 = connection.transmit(cmd)
        if (sw1, sw2) != (0x90, 0x00):
            raise ValueError('Badge incompatible ou retiré trop tôt.')
        return bytes(data)
    try:
        apdu([0, 0xA4, 0x04, 0x00, 7, 0xD2, 0x76, 0, 0, 0x85, 0x01, 0x01, 0])
        apdu([0, 0xA4, 0x00, 0x0C, 2, 0xE1, 0x04])
        return parse_ndef(apdu([0, 0xB0, 0, 0, 128]))
    finally:
        connection.disconnect()


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def submit(token, proof):
    """No automatic retries; a lost response may mean a committed punch."""
    body = json.dumps({'tenantID': 'testenfc', 'op': 'oneTouch360',
                       'terminalToken': token, 'proof': proof}).encode()
    req = urllib.request.Request(API, data=body, method='POST', headers={
        'Content-Type': 'application/json', 'Accept': 'application/json',
        'Cache-Control': 'no-store'})
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    try:
        with opener.open(req, timeout=12) as response:
            raw = response.read(32769)
            if len(raw) > 32768:
                raise ValueError('Réponse trop longue.')
            d = json.loads(raw)
        return receipt(d)
    except urllib.error.HTTPError as e:
        if e.code in (400, 401, 403, 404, 409, 429):
            raise RuntimeError('Pointage refusé ou récent. Vérifiez RH avant de recommencer.') from None
        raise RuntimeError('Pointage non confirmé. Vérifiez RH avant de recommencer.') from None
    except Exception:
        raise RuntimeError('Pointage non confirmé. Vérifiez RH avant de recommencer.') from None


def receipt(d):
    if not isinstance(d, dict) or d.get('success') is not True:
        raise ValueError('Pointage non confirmé.')
    p = d.get('punch')
    if not isinstance(p, dict) or p.get('tenantID') != 'testenfc' or p.get('pointageMode') != 'BADGE_SDM360' or not p.get('staffId') or not p.get('id'):
        raise ValueError('Reçu invalide.')
    kind = d.get('punchType')
    if kind not in ('ENTRÉE', 'SORTIE') or kind != p.get('type'):
        raise ValueError('Reçu invalide.')
    ts = p.get('timestamp')
    if isinstance(ts, bool) or not isinstance(ts, (int, float)) or not 1000000000000 < ts < 5000000000000:
        raise ValueError('Heure non confirmée.')
    # Display server instant in the fixed site's local timezone (France/Switzerland).
    from zoneinfo import ZoneInfo
    time = datetime.fromtimestamp(ts / 1000, ZoneInfo('Europe/Zurich')).strftime('%H:%M')
    name = str(p.get('staffName') or 'Collaborateur')[:120]
    return kind, time, name


def main():
    import tkinter as tk
    from tkinter import simpledialog, messagebox
    from smartcard.System import readers
    from smartcard.CardMonitoring import CardMonitor, CardObserver
    root = tk.Tk()
    root.title('iCHEF · TIME TRUST ONE TOUCH · PILOTE TESTENFC')
    root.geometry('850x480')
    root.configure(bg='#102e36')
    root.withdraw()
    token = simpledialog.askstring('Autorisation de borne', 'Code RH de la borne USB ONE TOUCH :', show='•', parent=root)
    if not token or not TOKEN.fullmatch(token):
        messagebox.showerror('iCHEF', 'Code invalide. Créez une borne USB dans RH.', parent=root)
        root.destroy(); return
    available = readers()
    names = [str(r) for r in available]
    # Require explicit selection of the contactless reader, never the SAM interface.
    if not names:
        messagebox.showerror('iCHEF', 'Aucun lecteur PC/SC détecté.', parent=root); root.destroy(); return
    menu = '\n'.join(f'{i+1}. {n}' for i,n in enumerate(names))
    choice = simpledialog.askinteger('Lecteur NFC', 'Sélectionnez le lecteur SANS CONTACT (pas SAM) :\n'+menu, minvalue=1, maxvalue=len(names), parent=root)
    if choice is None:
        root.destroy(); return
    selected = names[choice-1]
    root.deiconify()
    root.columnconfigure(0,weight=1)
    tk.Label(root,text='iCHEF  |  TIME TRUST',font=('Arial',26,'bold'),fg='white',bg='#102e36').pack(pady=(30,5))
    tk.Label(root,text='ONE TOUCH PRO · TESTENFC · EN LIGNE',font=('Arial',12),fg='#a9c8cf',bg='#102e36').pack()
    title = tk.Label(root,text='PRÊT',font=('Arial',34,'bold'),fg='white',bg='#102e36'); title.pack(pady=(65,12))
    detail = tk.Label(root,text='Présentez votre badge personnel',font=('Arial',20),fg='white',bg='#102e36',wraplength=760); detail.pack(pady=10)
    clock = tk.Label(root,text='',font=('Arial',32,'bold'),fg='white',bg='#102e36'); clock.pack(pady=10)
    events = queue.Queue(); lock = threading.Lock(); busy = False; present = False; closed = False; generation = 0
    def work(card):
        try:
            proof = read_card(card)
        except Exception:
            events.put(('error','Lecture impossible. Aucun envoi effectué.')); return
        try:
            events.put(('success',submit(token,proof)))
        except Exception as e:
            events.put(('error',str(e)))
    class Observer(CardObserver):
        def update(self, observable, actions):
            nonlocal busy, present
            added, removed = actions
            with lock:
                if closed: return
                if any(str(c.reader)==selected for c in removed): present=False
                for c in added:
                    if str(c.reader)!=selected or present: continue
                    present=True
                    if busy: continue
                    busy=True; events.put(('busy',None))
                    threading.Thread(target=work,args=(c,),daemon=True).start()
    def draw(state, heading, text, at=''):
        colors={'ready':'#102e36','busy':'#102e36','in':'#176347','out':'#205888','error':'#822d35'}
        c=colors[state]; root.configure(bg=c)
        for w in root.winfo_children(): w.configure(bg=c)
        title.configure(text=heading); detail.configure(text=text); clock.configure(text=at)
    def reset(g):
        if g==generation:
            with lock: active=busy
            if not active: draw('ready','PRÊT','Présentez votre badge personnel')
    def poll():
        nonlocal busy,generation
        try:
            while True:
                state,value=events.get_nowait(); generation+=1
                if state=='busy': draw('busy','VALIDATION…','Lecture et enregistrement en cours')
                else:
                    if state=='success':
                        kind,at,name=value
                        draw('in' if kind=='ENTRÉE' else 'out','ARRIVÉE ENREGISTRÉE' if kind=='ENTRÉE' else 'DÉPART ENREGISTRÉ',('Bonjour '+name+' ! Bonne journée.' if kind=='ENTRÉE' else 'Merci '+name+' ! À bientôt.'),at)
                        try: root.bell()
                        except Exception: pass
                    else: draw('error','À VÉRIFIER',value)
                    with lock: busy=False
                    root.after(6500,reset,generation)
        except queue.Empty: pass
        root.after(50,poll)
    monitor=CardMonitor(); observer=Observer(); monitor.addObserver(observer)
    def close():
        nonlocal closed
        with lock: closed=True
        monitor.deleteObserver(observer); root.destroy()
    root.protocol('WM_DELETE_WINDOW',close); root.after(50,poll); root.mainloop()

if __name__=='__main__':
    main()



