#!/usr/bin/env python3
"""Make a QR code SVG with the system's libqrencode. usage: make-qr.py URL OUT.svg"""
import ctypes, sys
lib = ctypes.CDLL('libqrencode.so.4')
class QR(ctypes.Structure): _fields_ = [('version', ctypes.c_int), ('width', ctypes.c_int), ('data', ctypes.POINTER(ctypes.c_ubyte))]
lib.QRcode_encodeString.restype = ctypes.POINTER(QR)
lib.QRcode_encodeString.argtypes = [ctypes.c_char_p, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int]
url, out = sys.argv[1], sys.argv[2]
q = lib.QRcode_encodeString(url.encode(), 0, 2, 2, 1).contents  # error level Q, 8-bit
w, m = q.width, 4
cells = ''.join(f'<rect x="{x+m}" y="{y+m}" width="1" height="1"/>' for y in range(w) for x in range(w) if q.data[y*w+x] & 1)
open(out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w+2*m} {w+2*m}" shape-rendering="crispEdges"><title>QR code: {url}</title><rect width="100%" height="100%" fill="#fff"/><g fill="#1d2433">{cells}</g></svg>')
print(out, 'version', q.version)
