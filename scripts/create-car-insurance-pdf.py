"""Build the capture tour's structured, searchable one-page policy document without PDF dependencies.

Everything in it is fictional: the insurer, the person, the vehicle and the numbers.
"""
from pathlib import Path
import textwrap

OUT = Path(__file__).resolve().parents[1] / 'public/desktop-tour-media/car-insurance-policy.pdf'
commands = []

def color(hex_value):
    return ' '.join(f'{int(hex_value[i:i+2], 16)/255:.3f}' for i in (0, 2, 4))

def box(x, y, w, h, fill):
    commands.append(f'{color(fill)} rg {x} {y} {w} {h} re f')

def text(value, x, y, size=10, bold=False, fill='253141'):
    value = value.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')
    commands.append(f'BT /F{2 if bold else 1} {size} Tf {color(fill)} rg 1 0 0 1 {x} {y} Tm ({value}) Tj ET')

def paragraph(value, x, y, width=97, size=10, leading=13):
    for line in textwrap.wrap(value, width=width):
        text(line, x, y, size)
        y -= leading
    return y

def section(number, title, y):
    text(number, 46, y, 9, True, '0A66C2')
    text(title, 68, y, 12, True, '15273B')
    return y - 20

def table(rows, y, split=210, header=None):
    if header:
        box(46, y - 7, 503, 20, '15273B')
        text(header[0], 56, y, 8, True, 'FFFFFF')
        text(header[1], split, y, 8, True, 'FFFFFF')
        y -= 20
    for index, (label, value) in enumerate(rows):
        box(46, y - 7, 503, 20, 'F1F5F9' if index % 2 == 0 else 'F8FAFC')
        text(label, 56, y, 9, True, '15273B')
        text(value, split, y, 9)
        y -= 20
    return y

box(0, 0, 595, 842, 'FFFFFF')
box(0, 728, 595, 114, '15273B')
text('HARBOURLINE MOTOR INSURANCE', 46, 802, 9, True, '9CC8FF')
text('Car insurance policy', 46, 765, 29, True, 'FFFFFF')
text('Policy schedule and certificate of motor insurance', 46, 744, 11, False, 'DFE9F1')

box(46, 656, 503, 53, 'EEF5FF')
for x, label, value in [(60, 'POLICY NUMBER', 'HL-4471-2093-MX'), (232, 'PERIOD OF COVER', '3 Feb 2026 - 2 Feb 2027'), (420, 'RENEWAL DATE', '3 February 2027')]:
    text(label, x, 691, 8, True, '52666A')
    text(value, x, 673, 11.5, True, '15273B')

y = section('01', 'Policyholder and vehicle', 633)
y = table([
    ('Policyholder', 'Alex Morgan'),
    ('Vehicle', '2022 Tessera Aria 1.5 Hybrid, 5-door hatchback'),
    ('Registration', 'KP22 XWD'),
    ('Use', 'Social, domestic and commuting'),
    ('Named drivers', 'Alex Morgan, Jamie Morgan'),
], y)

y = section('02', 'What is covered', y - 16)
y = table([
    ('Comprehensive cover', 'Accidental damage, fire and theft'),
    ('Third-party liability', 'Unlimited for injury; 20,000,000 for property'),
    ('Windscreen', 'Included; excess 95'),
    ('Courtesy car', 'Included for up to 21 days'),
], y, header=('COVER', 'LIMIT OR DETAIL'))

y = section('03', 'Premium and excess', y - 16)
y = table([
    ('Annual premium', '684.00'),
    ('Insurance premium tax', '82.08'),
    ('Total paid', '766.08, paid in full on 3 February 2026'),
    ('Compulsory excess', '250'),
    ('Voluntary excess', '150'),
    ('No-claims discount', '6 years, protected'),
], y)

y = section('04', 'Before your renewal date', y - 16)
y = paragraph('This policy ends at 23:59 on 2 February 2027. To stay insured, renew on or before 3 February 2027. We will send your renewal quote about three weeks before that date.', 46, y)
y = paragraph('Before renewing, check that your mileage, address, named drivers and vehicle use are still correct, and compare the renewal quote with this schedule. Tell us about any claims or motoring convictions since the start date.', 46, y - 5)

y = section('05', 'Claims and contact', y - 16)
y = paragraph('Claims line: 0800 555 0142, open 24 hours. Policy changes: 0800 555 0119, weekdays 08:00 to 18:00. Quote your policy number, HL-4471-2093-MX, whenever you contact us.', 46, y)
assert y > 38, f'Document content exceeds the page: {y}'
box(46, 31, 503, 1, 'DCE5E8')
text('POLICY SCHEDULE - SAMPLE DOCUMENT FOR A PRODUCT TOUR', 46, 18, 7, True, '52666A')
text('HL-4471-2093-MX / page 1 of 1', 430, 18, 7, False, '52666A')

stream = '\n'.join(commands).encode('ascii')
objects = [
    b'<< /Type /Catalog /Pages 2 0 R >>',
    b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
    f'<< /Length {len(stream)} >>\nstream\n'.encode() + stream + b'\nendstream',
    b'<< /Title (Car insurance policy - Policy schedule) /Subject (Sample policy for a product tour; renewal date 3 February 2027) >>',
]
pdf = bytearray(b'%PDF-1.4\n')
offsets = [0]
for index, obj in enumerate(objects, 1):
    offsets.append(len(pdf))
    pdf += f'{index} 0 obj\n'.encode() + obj + b'\nendobj\n'
xref = len(pdf)
pdf += f'xref\n0 {len(objects)+1}\n0000000000 65535 f \n'.encode()
for offset in offsets[1:]:
    pdf += f'{offset:010} 00000 n \n'.encode()
pdf += f'trailer\n<< /Size {len(objects)+1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n{xref}\n%%EOF\n'.encode()
OUT.write_bytes(pdf)
print(f'Created {OUT.name}: {len(pdf)} bytes; final body baseline {y}px')
