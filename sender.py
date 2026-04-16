import requests
import time
import psutil

url = "http://127.0.0.1:8000/api/save-stats"

print("🚀 Avvio invio dati a Laravel... Premi CTRL+C per fermare.")

try:
    while True:
        # Prepariamo il pacchetto dati
        payload = {
            "cpu": psutil.cpu_percent(interval=1),
            "ram": psutil.virtual_memory().percent,
            "disk": psutil.disk_usage('/').percent
        }
        
        # Spediamo a Laravel
        try:
            response = requests.post(url, json=payload)
            if response.status_code == 200:
                print(f"✅ Dati inviati! Risposta: {response.json()}")
            else:
                print(f"❌ Errore Server: {response.status_code}")
        except Exception as e:
            print(f"⚠️ Laravel non risponde: {e}")
            
        time.sleep(5) # Aspetta 5 secondi prima del prossimo invio
except KeyboardInterrupt:
    print("\n🛑 Invio interrotto.")