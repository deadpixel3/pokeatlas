"""Reads the 64-bit Pawn scripts (.amx, compact encoding) and lists the constants each one uses."""

import struct

MAGIC64 = 0xF1E1


def cells(d):
    """Code and data cells of a script as unsigned 64-bit ints."""
    size, magic, _, _, flags, _, cod, _, hea = struct.unpack_from("<IHBBHHIII", d, 0)
    if magic != MAGIC64:
        raise ValueError("not a 64-bit script")
    if not flags & 4:
        return list(struct.unpack_from("<%dQ" % ((size - cod) // 8), d, cod))
    out, v, fresh = [], 0, True
    for b in d[cod:size]:
        if fresh:
            v = -1 if b & 0x40 else 0
        v = (v << 7) | (b & 0x7F)
        fresh = not b & 0x80
        if fresh:
            out.append(v & 0xFFFFFFFFFFFFFFFF)
    if len(out) != (hea - cod) // 8:
        raise ValueError("bad cell count %d, expected %d" % (len(out), (hea - cod) // 8))
    return out
