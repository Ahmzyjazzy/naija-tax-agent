import requests

def cac_public_search(business_name: str) -> dict:
    """
    Searches for a given business name using CAC's public search API:
    https://icrp.cac.gov.ng/name_similarity_app/api/public_search/search/new

    Args:
        business_name (str): The name of the business to search.

    Returns:
        dict: A dictionary describing whether the business name exists and related info.
    """

    url = "https://icrp.cac.gov.ng/name_similarity_app/api/public_search/search/new"
    payload = {
        "SearchType": "ALL",  # can be ALL | APPROVED_NAME | RC_NUMBER
        "searchTerm": business_name
    }

    try:
        response = requests.post(url, json=payload, timeout=15)
    except requests.exceptions.RequestException as e:
        return {"error": f"Network error: {str(e)}"}

    if response.status_code != 200:
        return {"error": f"Failed to fetch data. Status code: {response.status_code}"}

    try:
        data = response.json()
    except ValueError:
        return {"error": "Invalid JSON response from CAC API."}

    if not data.get("success"):
        return {"error": "Search request unsuccessful", "details": data}

    results = data.get("data", [])
    if not results:
        return {
            "searched_name": business_name,
            "status": "available",
            "message": "No matching business names found.",
            "matches_found": 0,
            "similar_names": []
        }

    # Normalize and check for exact match
    exists = any(
        item["approvedName"].lower() == business_name.lower() for item in results
    )

    # Format detailed results
    similar_names = [
        {
            "approved_name": item.get("approvedName"),
            "rc_number": item.get("rcNumber"),
            "classification": item.get("classificationName"),
            "status": item.get("status"),
            "registration_date": item.get("companyRegistrationDate"),
        }
        for item in results
    ]

    return {
        "searched_name": business_name,
        "status": "exists" if exists else "similar_found",
        "message": "Exact match found." if exists else "Similar names exist; review required.",
        "matches_found": len(similar_names),
        "results": similar_names,
    }
