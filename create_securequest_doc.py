from docx import Document
from docx.shared import Pt, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn

doc = Document()
sec = doc.sections[0]
sec.top_margin = Inches(0.8)
sec.bottom_margin = Inches(0.8)
sec.left_margin = Inches(0.9)
sec.right_margin = Inches(0.9)

styles = doc.styles
styles['Normal'].font.name = 'Times New Roman'
styles['Normal']._element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
styles['Normal'].font.size = Pt(12)
for name, size in [('Title', 19), ('Heading 1', 15), ('Heading 2', 13)]:
    styles[name].font.name = 'Times New Roman'
    styles[name]._element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
    styles[name].font.size = Pt(size)

title = doc.add_paragraph(style='Title')
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
title.add_run('SecureQuest')
sub = doc.add_paragraph()
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub.add_run('10 bezpečnostních hrozeb rozdělených podle obtížnosti').bold = True
doc.add_paragraph('Přehled témat pro výukový simulátor zabezpečení aplikací.')

levels = [
('Úroveň 1 - Začátečník', [
('1. Phishing', 'Phishing je podvod, při kterém se útočník vydává za důvěryhodnou osobu nebo organizaci. Pomocí falešných e-mailů, zpráv či webových stránek se snaží získat hesla, přístupové údaje nebo jiné citlivé informace.'),
('2. Weak Authentication - Slabé ověřování', 'Slabé ověřování vzniká, když aplikace nedostatečně ověřuje identitu uživatele. Příčinou mohou být snadno uhodnutelná hesla, chybějící vícefaktorové ověřování nebo nesprávná správa přihlášení.'),
('3. Brute Force Attack - Útok hrubou silou', 'Při útoku hrubou silou se útočník pokouší uhodnout přihlašovací údaje opakovaným zkoušením mnoha kombinací hesel. Riziko roste, pokud aplikace neomezuje počet neúspěšných pokusů o přihlášení.'),
('4. Sensitive Data Exposure - Únik citlivých dat', 'K úniku citlivých dat dochází, když nejsou dostatečně chráněny osobní údaje, hesla nebo přístupové tokeny. Důvodem může být nebezpečné ukládání, přenos nebo zpřístupnění těchto informací.'),
('5. Security Misconfiguration - Chybná bezpečnostní konfigurace', 'Chybná bezpečnostní konfigurace znamená nevhodné nastavení aplikace nebo serveru. Patří sem například ponechaný ladicí režim, zbytečně dostupné administrační funkce nebo příliš široká uživatelská oprávnění.'),
]),
('Úroveň 2 - Pokročilý', [
('6. SQL Injection - SQLi', 'SQL Injection je zranitelnost, při které nedostatečně ošetřený vstup může změnit význam databázového dotazu. Útočník tak může získat neoprávněný přístup k datům nebo ovlivnit jejich obsah.'),
('7. Cross-Site Scripting - XSS', 'XSS je zranitelnost webové aplikace, která umožňuje zobrazit nebo spustit nebezpečný skript v prohlížeči uživatele. Vzniká zejména tehdy, když aplikace nesprávně zpracovává a zobrazuje nedůvěryhodný obsah.'),
('8. Broken Access Control - Nedostatečné řízení přístupu', 'Nedostatečné řízení přístupu nastává, pokud aplikace správně nekontroluje oprávnění k datům nebo funkcím. Běžný uživatel pak může získat přístup k informacím nebo akcím, které mu nemají být dostupné.'),
('9. Insecure File Upload - Nebezpečné nahrávání souborů', 'Nebezpečné nahrávání souborů vzniká, když aplikace přijímá a ukládá soubory bez vhodné kontroly. Takové soubory mohou představovat riziko pro server, aplikaci nebo její uživatele.'),
]),
('Úroveň 3 - Expert', [
('10. Cross-Site Request Forgery - CSRF', 'CSRF je útok, při kterém se útočník pokouší přimět prohlížeč přihlášeného uživatele, aby bez jeho záměru odeslal požadavek do webové aplikace. Hrozí zejména u akcí, které mění nastavení nebo data účtu.'),
])]

for heading, items in levels:
    doc.add_heading(heading, level=1)
    for name, text in items:
        p = doc.add_paragraph(style='Heading 2')
        p.add_run(name)
        doc.add_paragraph(text)

out = 'SecureQuest_10_bezpecnostnich_hrozeb.docx'
doc.save(out)
print(out)
