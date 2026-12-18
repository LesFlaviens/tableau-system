"""iCHEF TIME TRUST V365I-B — restauration de la borne autonome de V360.
STAGING exclusivement. Le serveur STAGING doit exposer le protocole NFC avant
tout essai matériel. Ne pas utiliser en production. Aucune relance automatique.
Cette copie ne remplace pas l'exécutable Windows V361D déjà installé.
"""
import json
import queue
import re
import threading
import urllib.request
import urllib.error
from datetime import datetime

# Aucun paramètre ni fallback vers le serveur de production.
API = 'https://tableau-system-staging.onrender.com/api/rh/nfc/v357'
TENANT = 'testenfc'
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
