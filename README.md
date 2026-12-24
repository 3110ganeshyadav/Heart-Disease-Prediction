# HeartCare AI
Heart disease classification · Ganesh Yadav · CodeAlpha Machine Learning

## Quick start

1. On Windows, right-click the ZIP and select **Extract All**.
2. Open **START_HERE.html** in Edge or Chrome. The app includes the trained model and works offline without installing Python.
3. Try the prefilled record. Change a sample value and click Run classifier. Restore example resets the form. Download JSON report saves the model scores.

**Telugu quick start**  
ZIP extract chesi START_HERE.html open cheyyi. Sample values marchi Run classifier click cheyyi. Original values kosam Restore example click cheyyi.

Use fictional data only. This educational classifier cannot diagnose heart disease or estimate personal medical risk.

## Files

- **START_HERE.html** includes the interface and prediction code in one file. Inputs are processed in the browser. The optional GitHub link needs internet.
- **python_app/** contains the original GitHub project, including the saved model, training notebook, Flask app, templates, dependency list and tests. Read its README for model limitations.
- **browser_source/** contains the editable browser modules, styling, assets and font license. The browser edition uses the original model parameters. Browser preprocessing may produce slightly different scores from Python.
- **build_offline.py** rebuilds START_HERE.html from browser_source with standard Python 3. Run it only after editing the browser files.

The original heart.csv dataset is in python_app. Use requirements-app.txt for Flask. This includes joblib.

## Optional Python app on Windows

Use Python 3.11 or 3.12. Open Command Prompt in the extracted project folder. The first installation needs internet.

```bat
cd python_app
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements-app.txt
.venv\Scripts\python.exe app.py
```

Visit http://127.0.0.1:8001 in a browser. Press Ctrl+C in Command Prompt to stop the server.

To run the app tests from python_app, use `.venv\Scripts\python.exe -m unittest discover -s tests -v`.

[GitHub source at the packaged revision](https://github.com/3110ganeshyadav/Heart-Disease-Prediction/tree/a41fcd1d3db254fc71451a4f588f004b9839c93b)
