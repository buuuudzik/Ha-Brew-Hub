const labels={
 restart:'Restart HA Core and refresh the browser.|Uruchom ponownie HA Core i odśwież przeglądarkę.|HA Core neu starten und Seite neu laden.|Reinicia HA Core y recarga el navegador.|Redémarrez HA Core et actualisez la page.|Riavvia HA Core e aggiorna la pagina.|Reinicie o HA Core e atualize a página.',
 hide:'Hide|Ukryj|Ausblenden|Ocultar|Masquer|Nascondi|Ocultar',
 manageCups:'Manage cups|Zarządzaj szklankami|Tassen verwalten|Gestionar tazas|Gérer les tasses|Gestisci tazze|Gerir chávenas',
 people:'People|Osoby|Personen|Personas|Personnes|Persone|Pessoas',
 newPerson:'New person|Nowa osoba|Neue Person|Nueva persona|Nouvelle personne|Nuova persona|Nova pessoa',
 personHint:'Save a drink with a name to show it here.|Zapisz napój z imieniem, aby osoba pojawiła się tutaj.|Ein Getränk mit Namen speichern, um die Person hier zu sehen.|Guarda una bebida con nombre para ver la persona aquí.|Enregistrez une boisson avec un prénom pour voir la personne ici.|Salva una bevanda con un nome per vedere la persona qui.|Guarde uma bebida com nome para ver a pessoa aqui.',
 person:'Person|Osoba|Person|Persona|Personne|Persona|Pessoa',
 search:'Find by person|Szukaj po osobie|Nach Person suchen|Buscar por persona|Rechercher par personne|Cerca per persona|Pesquisar por pessoa',
 photo:'Photo|Zdjęcie|Foto|Foto|Photo|Foto|Foto',
 photoError:'Invalid photo|Błędne zdjęcie|Ungültiges Foto|Foto no válida|Photo incorrecte|Foto non valida|Foto inválida',
 settings:'Settings|Ustawienia|Einstellungen|Ajustes|Paramètres|Impostazioni|Definições',
 admin:'Admin-only widgets|Widżety tylko dla administratorów|Widgets nur für Admins|Widgets solo para administradores|Widgets réservés aux administrateurs|Widget solo per amministratori|Widgets só para administradores',
 backup:'Backup|Kopia zapasowa|Sicherung|Copia de seguridad|Sauvegarde|Backup|Cópia de segurança',
 restore:'Replace lists and cups from JSON|Zastąp listy i kubki z pliku JSON|Listen und Tassen aus JSON ersetzen|Reemplazar listas y tazas con JSON|Remplacer listes et tasses par JSON|Sostituisci liste e tazze da JSON|Substituir listas e chávenas por JSON',
 denied:'Access denied|Brak uprawnień|Zugriff verweigert|Acceso denegado|Accès refusé|Accesso negato|Acesso negado',
 conflict:'Lists changed or busy. Retry.|Listy zmienione lub zajęte. Spróbuj ponownie.|Listen geändert oder belegt. Erneut versuchen.|Listas modificadas u ocupadas. Reintenta.|Listes modifiées ou occupées. Réessayez.|Liste modificate o occupate. Riprova.|Listas alteradas ou ocupadas. Tente novamente.',
 offlineSync:'No connection to BrewHub|Brak połączenia z BrewHub|Keine Verbindung zu BrewHub|Sin conexión a BrewHub|Connexion à BrewHub indisponible|Nessuna connessione a BrewHub|Sem ligação ao BrewHub',
 unsaved:'Command sent. Lists not saved!|Polecenie wysłane. Nie zapisano list!|Gesendet. Listen nicht gespeichert!|Enviado. Listas sin guardar.|Envoyé. Listes non enregistrées.|Inviato. Liste non salvate.|Enviado. Listas não guardadas.',
 setup:'Restart HA and add the BrewHub integration|Uruchom ponownie HA i dodaj integrację BrewHub|HA neu starten und BrewHub hinzufügen|Reinicia HA y añade BrewHub|Redémarrez HA et ajoutez BrewHub|Riavvia HA e aggiungi BrewHub|Reinicie o HA e adicione BrewHub',
 duplicate:'Already in favorites|Już w ulubionych|Bereits gespeichert|Ya en favoritos|Déjà dans les favoris|Già nei preferiti|Já nos favoritos',
 reset:'Reset|Cofnij|Zurücksetzen|Restablecer|Réinitialiser|Ripristina|Repor'
}
export const extra=(key,lang)=>labels[key]?.split('|')[['en','pl','de','es','fr','it','pt'].indexOf(lang)]
