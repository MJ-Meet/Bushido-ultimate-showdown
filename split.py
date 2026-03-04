import os

with open('index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

css_lines = lines[10:253]
with open('static/css/style.css', 'w', encoding='utf-8') as f:
    f.writelines(css_lines)

js_lines = lines[594:7066]
with open('static/js/main.js', 'w', encoding='utf-8') as f:
    f.writelines(js_lines)

html_lines = lines[:9]
html_lines.append('<link rel="stylesheet" href="{{ url_for(\'static\', filename=\'css/style.css\') }}">\n')
html_lines.extend(lines[254:593])
html_lines.append('<script type="module" src="{{ url_for(\'static\', filename=\'js/main.js\') }}"></script>\n')
html_lines.extend(lines[7067:])

with open('templates/index.html', 'w', encoding='utf-8') as f:
    f.writelines(html_lines)

print('File split complete.')
