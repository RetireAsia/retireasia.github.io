from pathlib import Path
from bs4 import BeautifulSoup
root=Path(__file__).parent
html=(root/'index.html').read_text(encoding='utf-8')
soup=BeautifulSoup(html,'html.parser')
ids=[el.get('id') for el in soup.select('[id]')]
assert len(ids)==len(set(ids)), 'Duplicate HTML IDs'
assert soup.select_one('#s40extra') is not None
assert soup.select_one('#s40nonthai') is not None
assert soup.select_one('#s40otherpublic') is not None
assert soup.select_one('#s40government') is not None
assert soup.select_one('#nsfother') is not None
assert soup.select_one('#nsfgov') is not None
assert soup.select_one('#nsfprivate') is not None
assert soup.select_one('#nsfemployed') is not None
bilingual=soup.select('#statutoryModules [data-en][data-th]')
assert len(bilingual)>=30, f'Expected at least 30 bilingual statutory labels, found {len(bilingual)}'
assert len(soup.select('#statutoryModules h2[data-en][data-th]'))>=6
for script in soup.select('script[src]'):
    assert (root/script['src']).is_file(), f"Missing script {script['src']}"
statutory=(root/'statutory.js').read_text(encoding='utf-8')
ui=(root/'statutory-ui.js').read_text(encoding='utf-8')
assert 'publishedMonthlyPensionRangeTHB' not in statutory
assert 'illustrativeOldAgePrincipalBeforeAnnualReturnsTHB' in statutory
assert 'longContributionBonusTHB' in statutory
assert 'monthlyAdditionalSavingsTHB' in statutory
assert 's40nonthai' in ui and 's40extra' in ui
assert 'otherPublicPensionMember:byId(\'s40otherpublic\').checked' in ui
assert 'otherSpecifiedPublicPension:byId(\'nsfother\').checked' in ui
assert 'governmentEmployee:byId(\'nsfgov\').checked' in ui
assert 'privateSchoolWelfareFundMember:byId(\'nsfprivate\').checked' in ui
assert 'formalEmployment:byId(\'nsfemployed\').checked' in ui
assert 'publicOfficer:byId(\'s40government\').checked' in ui
assert 'pension_unmodelled' in (root/'statutory.js').read_text(encoding='utf-8')
assert 'No Option 3 amount is calculated pending written SSO clarification.' in ui
assert 'SSO announcement reported 28 June 2026' in ui
assert 'id="nsfother" type="checkbox"' in html and 'hidden' not in html[html.index('id="nsfother"')-20:html.index('id="nsfother"')+80]
assert 'before SSO-declared annual returns' in ui
assert 'RetireAsiaThailandRefreshStatutoryOutputs' in ui
app=(root/'app.js').read_text(encoding='utf-8')
assert 'RetireAsiaThailandRefreshStatutoryOutputs' in app
assert "postMessage({type:'retireasia:thailand-analytics',event},'*')" in app
assert 'localStorage' not in app
assert "trackEvent('csv_download')" in app and "trackEvent('xlsx_download')" in app
assert "trackEvent('calculation_completed')" in app
assert 'salary' not in app[app.index('function trackEvent'):app.index('function forecastRows')]
assert 'applyStatutoryLanguage' in app
assert soup.select_one('#thCsv') and soup.select_one('#thExcel')
assert any(x.get('src')=='excel-export.js' for x in soup.select('script[src]'))
print(f'TH21/TH22 checks passed: {len(ids)} unique IDs, {len(bilingual)} bilingual statutory elements, Section 40 corrected model present.')
