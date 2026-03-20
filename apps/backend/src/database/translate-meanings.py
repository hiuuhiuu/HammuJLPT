import json
import sys
import re
import concurrent.futures
from deep_translator import GoogleTranslator

def translate_word(word):
    try:
        translator = GoogleTranslator(source='en', target='ko')
        return word, translator.translate(word)
    except Exception as e:
        print(f"Error translating {word}: {e}")
        return word, word

def main():
    dump_files = ['/tmp/dump_N3.json', '/tmp/dump_N2.json', '/tmp/dump_N1.json']
    all_cards = []
    
    for df in dump_files:
        try:
            with open(df, 'r', encoding='utf-8') as f:
                all_cards.extend(json.load(f))
        except Exception as e:
            print(f"Error reading {df}: {e}")

    eng_strings = set()
    for card in all_cards:
        for m in (card.get('meanings') or []):
            if re.search(r'[a-zA-Z]', m):
                eng_strings.add(m.strip())
                
    eng_list = sorted(list(eng_strings))
    print(f"Total unique English strings: {len(eng_list)}")
    
    translation_map = {}
    
    # Check if partial map exists to avoid re-translating
    try:
        with open('/tmp/eng_to_ko.json', 'r', encoding='utf-8') as f:
            translation_map = json.load(f)
            print(f"Loaded {len(translation_map)} existing translations.")
    except:
        pass

    to_translate = [w for w in eng_list if w not in translation_map]
    print(f"Need to translate: {len(to_translate)}")

    completed_count = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=30) as executor:
        future_to_word = {executor.submit(translate_word, w): w for w in to_translate}
        for future in concurrent.futures.as_completed(future_to_word):
            word, result = future.result()
            translation_map[word] = result
            completed_count += 1
            if completed_count % 100 == 0:
                print(f"Translated {completed_count}/{len(to_translate)}...")

    with open('/tmp/eng_to_ko.json', 'w', encoding='utf-8') as f:
        json.dump(translation_map, f, ensure_ascii=False, indent=2)

    print("Translation map saved to /tmp/eng_to_ko.json")

if __name__ == "__main__":
    main()
