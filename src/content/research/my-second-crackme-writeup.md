# "My Second Crackme" — Writeup

**Challenge:** TrynaToBe6for6Def's "My Second Crackme"
**Platform:** Windows (PE32+, x86-64) · **Language:** C/C++ · **Points:** 200
**Goal:** Find the correct password (no patching).

**Flag:** `CMO{Xor_N0t_3nough}`

---

## TL;DR

The program checks a **14-character** password. Despite a large block of
SSE/`CONCAT`-looking code in the decompiler, the entire check is **XOR-linear**.
It reduces to 14 XOR equations, which form a chain that can be solved by hand:

```text
i0            = 0x58
i0  ^ i1      = 0x37
i1  ^ i2      = 0x1d
i2  ^ i3      = 0x2d
i3  ^ i4      = 0x11
i4  ^ i5      = 0x7e
i5  ^ i6      = 0x44
i6  ^ i7      = 0x2b
i7  ^ i8      = 0x6c
i8  ^ i9      = 0x5d
i9  ^ i10     = 0x01
i10 ^ i11     = 0x1a
i11 ^ i12     = 0x12
i12 ^ i13     = 0x0f
```

Solving the chain gives `Xor_N0t_3nough`.

---

## Tools

- `file`, `strings` — quick recon
- `pefile` / any PE parser — sections & imports
- `capstone` — disassembly
- Python — re-implement / emulate the check and solve

No debugger or Windows VM was required. (See the last section for how to run
this on Apple Silicon without Windows.)

---

## 1. Recon

```bash
$ file My_Second_Crackme.exe
My_Second_Crackme.exe: PE32+ executable (console) x86-64, for MS Windows
```

Not packed — strings are in the clear:

```bash
$ strings -a -n 4 My_Second_Crackme.exe | grep -iE 'password|flag|today|yea'
enter the password :
Flag : CMO{%s}
Not today...
Yeaaaaa!!! Discord : imrate
```

So the flag is `CMO{<password>}`; we only need the password.

Relevant imports (CRT): `fgets`, `printf`, `puts`, `strlen`, `strcspn`, `fflush`.

Headers:

| Section | VA | Size |
|---|---|---|
| `.text` | `0x140001000` | `0x1c00` |
| `.rdata` | `0x140003000` | `0x1000` |
| `.data` | `0x140004000` | `0x200` |

ImageBase `0x140000000`, entry point `0x13d0` (jumps into CRT startup).

---

## 2. Locating `main`

The only function referencing `"enter the password : "` (at `0x1400030b0`) is:

```text
0x140001440   main
```

It also references the success banner (`0x1400030e6`), the flag format
(`0x1400030c9`), and the failure banner (`0x1400030d9`).

---

## 3. Program flow

```c
printf("enter the password : ");
fflush(stdout);
fgets(buf, 64, stdin);          // reads the line
p = strcspn(buf, "\r\n");       // strip newline
buf[p] = 0;

seed = *(uint32*)0x140004000;   // <-- hardcoded
if (strlen(buf) == 14) {
    ... checks ...
}
```

### The seed

At `0x1400014ae`: `mov edi, [rip+0x2b4c]` → reads `0x140004000`.

`.data` at `0x140004000` contains `37 13 00 00` = **`0x1337` (4919)**.

This is a fixed constant — there is no time/argv/random seeding. Every
"magic number" in the checker is derived from `0x1337`.

### Length gate

`strlen(buf)` must equal `0xe` (14). Otherwise it falls straight to
`puts("Not today...")`.

---

## 4. The constant generator

Eight 32-bit values are derived from the seed (the same ones feeding the
`xmm` registers in the checker):

```text
A   = seed*0xC2A29A69 + 0xD3DC167E
R11 = seed*0x8D6072DD + 0x961BAFAD
C   = seed*0xCFDDDF21 + 0xCD1DCF18
D   = seed*0x0FFA0F0D + 0xAF5AAD71
R8  = seed*0xEF1C5E89 + 0x20DA7756
R9  = seed*0x5AD7FE55 + 0xAFE533D7
R10 = seed*0xC8333031 + 0x69ACC4C4
S   = seed*0x6BFE3E19 + 0x391EB2E2
```

The SSE block keeps the **low byte of `(value >> 16)`** of each, in the order
`A, R11, C, D, R8, R9, R10, S`, producing the constant byte vector:

```text
base = 41 5A 58 31 F6 2D 3F 59      (= 0x593f2df631585a41 little-endian)
```

Six more seed-derived bytes are used by the byte checks:

```text
d1 = (seed*0xD3DC57F9 + 0xC21F1C8A) >> 16 & 0xFF = 0xFD
d2 = (seed*0x9B355305 + 0x3EAD62FB) >> 16 & 0xFF = 0x4B
d3 = (seed*0xEBA1483D + 0x0DAA96F5) >> 16 & 0xFF = 0xAD
d4 = (seed*0x41C64E6D + 0x00003039) >> 16 & 0xFF = 0x6D   (classic LCG constants)
d5 = (seed*0xEE067F11 + 0xD6651C2C) >> 16 & 0xFF = 0x38
d6 = (seed*0x807DBCB5 + 0xA70427DF) >> 16 & 0xFF = 0x09
```

---

## 5. The six byte checks

At `0x140001616`–`0x1400016bd` (before the success banner) the program performs
six checks. In each, two password bytes are XORed with one derived byte and
compared:

```asm
; i5 ^ i4 ^ d1 == 0x83
movzx ecx, byte [rbp-0x3b]      ; i5
movzx eax, byte [rbp-0x3c]      ; i4
imul  edx, edi, 0xD3DC57F9
add   edx, 0xC21F1C8A
shr   edx, 16
mov   r8d, ecx
xor   r8b, al
xor   r8b, dl
cmp   r8b, 0x83

; i6 ^ i5 ^ d2 == 0x0F     (0x140001640)
; i4 ^ i3 ^ d3 == 0xBC     (0x14000165d)
; i0      ^ d4 == 0x35     (0x140001678)
; i3 ^ i2 ^ d5 == 0x15     (0x14000168d)
; i1 ^ i2 ^ d6 == 0x14     (0x1400016a9)
```

As equations (after moving the constants to the right):

```text
i0      = 0x35 ^ d4 = 0x58
i1 ^ i2 = 0x14 ^ d6 = 0x1d
i2 ^ i3 = 0x15 ^ d5 = 0x2d
i3 ^ i4 = 0xbc ^ d3 = 0x11
i4 ^ i5 = 0x83 ^ d1 = 0x7e
i5 ^ i6 = 0x0f ^ d2 = 0x44
```

These pin `i0` and the differences between bytes `i1..i6`.

---

## 6. The "SSE" block (the scary part)

From `0x1400014c6` to `0x140001610` there is a large chunk of SSE code:
`imul`-derived constants, `punpck*`, `psrld`, `packuswb`, `pshuf*`, `pandn`,
`por`, `pxor`, ending with:

```asm
0x1400015fe  movq rax, xmm3
0x140001603  movabs rcx, 0x56252cab5d734876
0x14000160d  cmp  rax, rcx
0x140001610  jne  fail
```

In the decompiler this shows up as a nest of `CONCAT16(...)`, `CONCAT14(...)`,
`SUB15xx(...)`, and `(0<s)*(s<0x100)*x - (0xff<s)` expressions. Those are **not
extra math** — they are Ghidra's rendering of:

- `CONCATxx` — glue bytes into one 64-bit integer for the single `cmp`;
- `packuswb` / `(0<s)*(s<0x100)*...` — 16-bit → 8-bit *saturating pack*;
- `pshuf*` / `punpck*` — **byte shuffles**.

Because every involved value is `< 0x100`, saturation is a no-op and the whole
block reduces to a **byte permutation plus XOR**. The instruction chain
(`xmm0 = input[0..7]`, `xmm1 = input[6..13]`) means:

- the low byte path uses only `i0` and `i1`;
- bytes `i2,i3,i4,i5` never enter the SSE compare at all.

Emulating the block for a few inputs (or reading registers in a debugger)
shows it is exactly this, compared against target bytes `76 48 73 5D AB 2C 25 56`
(LE of `0x56252cab5d734876`):

```text
out[0] = base[0] ^ i0  ^ i1    == 0x76   ->  i0  ^ i1  = 0x37
out[1] = base[1] ^ i11 ^ i12   == 0x48   ->  i11 ^ i12 = 0x12
out[2] = base[2] ^ i6  ^ i7    == 0x73   ->  i6  ^ i7  = 0x2B
out[3] = base[3] ^ i7  ^ i8    == 0x5D   ->  i7  ^ i8  = 0x6C
out[4] = base[4] ^ i8  ^ i9    == 0xAB   ->  i8  ^ i9  = 0x5D
out[5] = base[5] ^ i9  ^ i10   == 0x2C   ->  i9  ^ i10 = 0x01
out[6] = base[6] ^ i10 ^ i11  == 0x25   ->  i10 ^ i11 = 0x1A
out[7] = base[7] ^ i12 ^ i13  == 0x56   ->  i12 ^ i13 = 0x0F
```

> **Key insight:** a 64-bit XOR is the same as eight independent byte XORs.
> Gluing bytes with `CONCAT` and doing one big `^` changes nothing. The SSE
> block exists only to look like cryptography.

---

## 7. Solving

Combine all 14 equations. `i0` is given; every following byte is
`previous ^ right-hand-side`:

| byte | computation | value | char |
|------|-------------|-------|------|
| i0  | given                        | `0x58` | `X` |
| i1  | `0x37 ^ i0`                  | `0x6f` | `o` |
| i2  | `0x1d ^ i1`                  | `0x72` | `r` |
| i3  | `0x2d ^ i2`                  | `0x5f` | `_` |
| i4  | `0x11 ^ i3`                  | `0x4e` | `N` |
| i5  | `0x7e ^ i4`                  | `0x30` | `0` |
| i6  | `0x44 ^ i5`                  | `0x74` | `t` |
| i7  | `0x2b ^ i6`                  | `0x5f` | `_` |
| i8  | `0x6c ^ i7`                  | `0x33` | `3` |
| i9  | `0x5d ^ i8`                  | `0x6e` | `n` |
| i10 | `0x01 ^ i9`                  | `0x6f` | `o` |
| i11 | `0x1a ^ i10`                 | `0x75` | `u` |
| i12 | `0x12 ^ i11`                 | `0x67` | `g` |
| i13 | `0x0f ^ i12`                 | `0x68` | `h` |

Password: **`Xor_N0t_3nough`**

Flag: **`CMO{Xor_N0t_3nough}`**

### One-liner (z3)

If you don't want to chain it by hand:

```python
from z3 import *
i = [BitVec(f'i{k}', 8) for k in range(14)]
s = Solver()
s.add(i[0] == 0x58)
for a, b, c in [(0,1,0x37),(1,2,0x1d),(2,3,0x2d),(3,4,0x11),(4,5,0x7e),
                (5,6,0x44),(6,7,0x2b),(7,8,0x6c),(8,9,0x5d),(9,10,0x01),
                (10,11,0x1a),(11,12,0x12),(12,13,0x0f)]:
    s.add(i[a] ^ i[b] == c)
s.check()
m = s.model()
print(bytes(m[x].as_long() for x in i))
# b'Xor_N0t_3nough'
```

---

## 8. Verifying

Feed `Xor_N0t_3nough` at the prompt:

```
enter the password : Xor_N0t_3nough
Yeaaaaa!!! Discord : imrate
Flag : CMO{Xor_N0t_3nough}
```

`Not today...` on anything else, or on a length ≠ 14.

---

## 9. Running/debugging on Apple Silicon (no Windows)

The file is a Windows x86-64 PE, but the check is pure CPU + a few CRT calls,
so you can solve it without Windows by **emulating the CPU**:

- **Unicorn** — map `.text/.rdata/.data` at `0x140000000`, set
  `RIP = 0x1400014ae`, point `RSI`/`RBP` at a scratch buffer, write the
  14 candidate bytes at `[RBP-0x40]`, hook the `strlen` call at `0x1400014b7`
  to return `14`, then run to `0x1400016c2` (success) vs `0x1400016e0` (fail).
- **angr** — symbolic execution; hook the CRT imports and explore to the
  success address.
- **Ghidra** — its P-Code emulator (pure Java, host-arch independent) can step
  the same function; stub the same `strlen` call.
- **Wine** — to simply *run* it on ARM Linux, use `box64`/Hangover/FEX + Wine;
  `winedbg` works but is rough.

> WinDbg / x64dbg are Windows-only and do not run on Kali ARM. Use CPU
> emulation instead, or a fully-emulated x86-64 Windows VM.

---

## Appendix — core disassembly

```
; seed
0x1400014ae  mov  edi, [rip+0x2b4c]      ; edi = 0x1337
0x1400014b4  mov  rcx, rsi
0x1400014b7  call strlen
0x1400014bc  cmp  rax, 0xE
0x1400014c0  jne  fail

; ... seed-derived constants ...
0x1400015fe  movq rax, xmm3
0x140001603  movabs rcx, 0x56252cab5d734876
0x14000160d  cmp  rax, rcx
0x140001610  jne  fail
0x140001616  movzx ecx, byte [rbp-0x3b]  ; i5
0x14000161a  movzx eax, byte [rbp-0x3c]  ; i4
0x14000161e  imul edx, edi, 0xD3DC57F9
0x140001624  add  edx, 0xC21F1C8A
0x14000162a  shr  edx, 0x10
0x14000162d  mov  r8d, ecx
0x140001630  xor  r8b, al
0x140001633  xor  r8b, dl
0x140001636  cmp  r8b, 0x83
...
0x1400016c2  lea  rcx, "Yeaaaaa!!! Discord : imrate"
0x1400016c9  call puts
0x1400016ce  lea  rcx, "Flag : CMO{%s}\n"
0x1400016d5  lea  rdx, [rbp-0x40]
0x1400016d9  call printf
0x1400016e0  lea  rcx, "Not today..."
```
