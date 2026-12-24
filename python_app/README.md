# HeartCare AI · Heart Disease Prediction

**Ganesh Yadav — CodeAlpha Machine Learning Internship**

A locally running, browser-based educational dashboard that uses the original trained logistic regression classifier. The dataset, notebook and saved estimator are preserved unchanged.

## Features

- Form with all 13 original dataset features, range and category validation, and a restore-example action
- Actual prediction and two class scores returned by the saved model (not simulated)
- Downloadable JSON model-output report (no personal form inputs stored or included)
- Responsive interface, model card, and error handling

## Run locally (Windows / macOS / Linux)

Use Python 3.11 or 3.12. From the repository root:
```bash
python -m venv .venv
```
Activate the environment:
- Windows PowerShell: `.venv\Scripts\Activate.ps1`
- Windows Command Prompt: `.venv\Scripts\activate.bat`
- macOS/Linux: `source .venv/bin/activate`

```bash
python -m pip install -r requirements-app.txt
python app.py
```
Open **http://127.0.0.1:8001**. No API key or external inference service is needed. To stop, press Ctrl+C in the terminal.

## Project files

| File | Purpose |
|---|---|
| app.py | Flask routes, original feature mapping, validation, inference |
| templates/ | Responsive dashboard |
| static/ | Styles, form interaction, result visualization |
| heart_disease_model.pkl | Original trained scikit-learn classifier |
| heart.csv | Original dataset |
| Disease_Prediction_project.ipynb | Original training/evaluation notebook |
| requirements-app.txt | App dependencies, including original estimator's scikit-learn version (1.6.1) |
| tests/test_app.py | HTTP and real-model smoke tests |

Run tests after installing dependencies:
```bash
python -m unittest discover -s tests -v
```

## Model card and limitations

- Logistic regression trained on 13 raw features; no preprocessing/scaling is applied by the original notebook.
- Target coding: 0 = disease absent, 1 = disease present in the dataset. Feature codes are those in the source CSV (the notebook does not document all category semantics).
- Original notebook row-level holdout result: accuracy 79.51%, ROC-AUC approximately 0.877. These are historical results, not independent validation of this app.
- The 1,025-row dataset contains 723 exact duplicate rows. The original random row-level split may have overlapping records, so its performance should not be treated as reliable evidence of generalization.
- The app bounds inputs to the observed dataset range. Outputs are classifier scores, not calibrated individual medical risk. Do not use them for clinical decisions, diagnosis, triage or reassurance. Use fictional or dataset examples instead of personal health information.
- Only load the trusted, repository-tracked pickle. Do not accept arbitrary model uploads.

Future research: deduplicate before splitting; use an independent validation set, assess calibration and subgroup performance, and document dataset provenance. A higher reported accuracy alone would not make this a medical device.

## Credits

Original model, notebook and project: Ganesh Yadav | CodeAlpha Machine Learning Internship.
