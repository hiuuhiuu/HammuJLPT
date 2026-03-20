import json
import concurrent.futures
from deep_translator import GoogleTranslator

def translate_word(word):
    try:
        translator = GoogleTranslator(source='en', target='ko')
        return word, translator.translate(word)
    except Exception as e:
        return word, word

def main():
    with open('/tmp/all_english_strings.json', 'r', encoding='utf-8') as f:
        all_strings = json.load(f)
        
    translation_map = {}
    try:
        with open('/tmp/eng_to_ko.json', 'r', encoding='utf-8') as f:
            translation_map = json.load(f)
    except:
        pass
        
    to_translate = [s for s in all_strings if s not in translation_map]
    print(f"Total: {len(all_strings)}, Need translating: {len(to_translate)}")
    
    completed_count = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=30) as executor:
        future_to_word = {executor.submit(translate_word, w): w for w in to_translate}
        for future in concurrent.futures.as_completed(future_to_word):
            word, result = future.result()
            translation_map[word] = result
            completed_count += 1
            if completed_count % 50 == 0:
                print(f"[{completed_count}/{len(to_translate)}]")

    with open('/tmp/eng_to_ko.json', 'w', encoding='utf-8') as f:
        json.dump(translation_map, f, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    main()
