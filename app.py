from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

LANGUAGES = {
    "auto": "Auto Detect", "en": "English", "te": "Telugu", "hi": "Hindi",
    "ta": "Tamil", "kn": "Kannada", "ml": "Malayalam", "bn": "Bengali",
    "mr": "Marathi", "gu": "Gujarati", "pa": "Punjabi", "ur": "Urdu",
    "es": "Spanish", "fr": "French", "de": "German", "it": "Italian",
    "pt": "Portuguese", "ru": "Russian", "ja": "Japanese", "ko": "Korean",
    "zh": "Chinese", "ar": "Arabic", "tr": "Turkish", "id": "Indonesian"
}

@app.get("/")
def home():
    return render_template("index.html", languages=LANGUAGES)

@app.post("/translate")
def translate():
    data = request.get_json(silent=True) or {}
    text = (data.get("text") or "").strip()
    source = data.get("source", "auto")
    target = data.get("target", "te")

    if not text:
        return jsonify(error="Please enter some text to translate."), 400
    if len(text) > 4500:
        return jsonify(error="Please keep your text under 4,500 characters."), 400
    if target not in LANGUAGES or target == "auto":
        return jsonify(error="Please choose a valid target language."), 400
    if source not in LANGUAGES:
        return jsonify(error="Please choose a valid source language."), 400
    if source == target:
        return jsonify(error="Choose two different languages."), 400

    try:
        params = {
            "q": text,
            "langpair": f"{source}|{target}",
        }
        response = requests.get(
            "https://api.mymemory.translated.net/get",
            params=params,
            timeout=20,
            headers={"User-Agent": "CodeAlphaLanguageTool/1.0"}
        )
        response.raise_for_status()
        result = response.json()
        translated = result.get("responseData", {}).get("translatedText", "")
        if not translated:
            return jsonify(error="The translation service returned an empty response. Try again."), 502
        if result.get("responseStatus") not in (200, "200"):
            return jsonify(error=result.get("responseDetails", "Translation service error.")), 502
        return jsonify(
            translated=translated,
            source=source,
            target=target,
            source_name=LANGUAGES[source],
            target_name=LANGUAGES[target]
        )
    except requests.Timeout:
        return jsonify(error="The translation service took too long. Please try again."), 504
    except requests.RequestException:
        return jsonify(error="Could not connect to the translation service. Check your internet connection."), 502
    except (ValueError, KeyError):
        return jsonify(error="Unexpected response from the translation service."), 502

if __name__ == "__main__":
    app.run(debug=True)
