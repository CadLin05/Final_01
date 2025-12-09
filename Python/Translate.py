from deep_translator import GoogleTranslator
import sys
sys.stdout.reconfigure(encoding='utf-8')

txt = sys.argv[1]
trgt_inp = sys.argv[2]

if txt and trgt_inp:
    translation_ok = True
else:
    print("No inputs received from Node.js.")
    
    
if translation_ok:
    output = GoogleTranslator(source="auto", target=trgt_inp).translate(txt)
    print(output)
else:
    print("Nothing to translate.")
    
sys.stdout.flush()
