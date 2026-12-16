# CodeAlpha Language Translation Tool

A responsive language translation web app built with **Python, Flask, HTML, CSS and JavaScript**.

## Features
- Source and target language selection
- Automatic source-language option
- Translation using the MyMemory Translation API
- Responsive dark premium interface
- Copy translated text
- Browser text-to-speech (where supported)
- Character counter and input validation
- Clear and swap language controls
- Friendly error handling

## Requirements
- Python 3.9 or newer
- Internet connection (translation uses an online API)
- VS Code or another code editor

## Run on Windows

1. Extract the ZIP file.
2. Open the extracted `CodeAlpha_Language_Translation_Tool` folder in VS Code.
3. Open Terminal in VS Code.
4. Create a virtual environment:

   ```bash
   python -m venv venv
   ```

5. Activate it:

   ```bash
   venv\\Scripts\\activate
   ```

6. Install packages:

   ```bash
   pip install -r requirements.txt
   ```

7. Start the application:

   ```bash
   python app.py
   ```

8. Open this address in your browser:

   `http://127.0.0.1:5000`

## How it works
The browser sends the text and selected language codes to the Flask `/translate` endpoint. The Python backend requests a translation from the MyMemory API and returns the translated text to the interface.

## API and limitations
This project uses the MyMemory Translation API, so an internet connection is required. The service has usage limits and availability may vary. Avoid submitting confidential or sensitive text to a third-party translation service. For production use, review the provider's current terms, limits and privacy policy, and consider an authenticated translation provider.

## Suggested GitHub repository name
`CodeAlpha_LanguageTranslationTool`

## Suggested project description
A responsive AI-assisted language translation web application developed using Python Flask, JavaScript, HTML and CSS, with language selection, text translation, copy and speech features.
