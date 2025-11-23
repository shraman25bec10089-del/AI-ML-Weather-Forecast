import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset
df = pd.read_csv("weather_dataset.csv")

# Split features/labels
X = df[['temperature_c', 'humidity_percent', 'pressure_hPa', 'wind_speed_kmph']]
y = df['condition']

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Random Forest
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Save model
joblib.dump(model, "weather_model.pkl")

print("Model trained and saved successfully!")
