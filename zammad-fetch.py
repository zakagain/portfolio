import re
import sys
import requests

ZAMMAD_URL = "https://support.zakariyakhalid.com"
TOKEN = "1Y-xYx4kzpEZWN7ZTwkF_Si29zb5tSMA9XhF9JVoCc812RuFdH0_mqGEt0dehFzN"
HEADERS = {
    "Authorization": f"Token token={TOKEN}",
    "Content-Type": "application/json",
}

def clean_html(raw_html):
    return re.sub(r"<[^<]+?>", "", raw_html or "").strip()

def get_ticket_details(ticket_number):
    # 1. Search by the visible ticket number. This instance returns a plain
    # array of ticket objects (some builds wrap it in {"records": [...]}), and
    # a bare query matches the number where the "number:" prefix does not.
    search_res = requests.get(
        f"{ZAMMAD_URL}/api/v1/tickets/search",
        params={"query": str(ticket_number)},
        headers=HEADERS,
    )
    search_res.raise_for_status()
    data = search_res.json()

    tickets = data if isinstance(data, list) else data.get("records", [])
    if not tickets:
        return f"Ticket #{ticket_number} not found."

    # The visible number is not the internal id, so take the id off the match.
    ticket_id = tickets[0]["id"]

    # 2. Fetch expanded ticket metadata to get human-readable 'state'
    ticket_res = requests.get(
        f"{ZAMMAD_URL}/api/v1/tickets/{ticket_id}",
        params={"expand": "true"},
        headers=HEADERS,
    )
    ticket_res.raise_for_status()
    ticket = ticket_res.json()

    # 3. Fetch the full conversation thread (articles)
    articles_res = requests.get(
        f"{ZAMMAD_URL}/api/v1/ticket_articles/by_ticket/{ticket_id}",
        headers=HEADERS,
    )
    articles_res.raise_for_status()
    articles = articles_res.json()

    output = [f"Title: {ticket['title']} | State: {ticket['state']}"]
    for a in articles:
        sender = a.get("from") or a.get("sender")
        body = clean_html(a.get("body"))
        output.append(f"\n--- From: {sender} ---\n{body}")

    return "\n".join(output)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python script.py <ticket_number>")
        sys.exit(1)
    print(get_ticket_details(sys.argv[1]))
