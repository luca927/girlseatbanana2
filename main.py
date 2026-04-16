import httpx
import psutil
import asyncio

async def invia_dati_a_laravel():
    url_laravel = "http://127.0.0.1:8000/api/save-stats" # La rotta che abbiamo creato
    
    while True:
        # 1. Prendiamo i dati reali
        data = {
            "cpu": psutil.cpu_percent(interval=1),
            "ram": psutil.virtual_memory().percent,
            "disk": psutil.disk_usage('/').percent
        }

        try:
            # 2. Spediamo il pacchetto a Laravel
            async with httpx.AsyncClient() as client:
                response = await client.post(url_laravel, json=data)
                print(f"Inviato! Risposta Laravel: {response.json()}")
        except Exception as e:
            print(f"Errore invio: {e}")
        
        await asyncio.sleep(5) # Inviamo ogni 5 secondi per non intasare il DB

asyncio.run(invia_dati_a_laravel())