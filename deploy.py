import os
import zipfile
import json
import urllib.request
import urllib.error

ZIP_NAME = "skyflow_temp_site.zip"
FILES_TO_ZIP = ["index.html", "style.css", "app.js"]

def create_zip():
    print("Creating ZIP archive of weather app files...")
    # Check if files exist
    for f in FILES_TO_ZIP:
        if not os.path.exists(f):
            print(f"Error: {f} not found in current directory. Make sure you run this script from the project root.")
            return False
            
    with zipfile.ZipFile(ZIP_NAME, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for f in FILES_TO_ZIP:
            zipf.write(f)
    print(f"ZIP archive {ZIP_NAME} created successfully.")
    return True

def make_request(url, method="GET", headers=None, data=None):
    if headers is None:
        headers = {}
    
    req = urllib.request.Request(url, method=method, headers=headers)
    
    try:
        if data:
            with urllib.request.urlopen(req, data=data) as response:
                return response.status, response.read().decode('utf-8')
        else:
            with urllib.request.urlopen(req) as response:
                return response.status, response.read().decode('utf-8')
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8')
    except Exception as e:
        return 0, str(e)

def main():
    print("=" * 60)
    print("          SkyFlow Weather App - Netlify Direct Deployer")
    print("=" * 60)
    
    # 1. Zip files
    if not create_zip():
        return
        
    try:
        # 2. Get API Token
        print("\nTo deploy, you need a Netlify Personal Access Token.")
        print("If you don't have one, log into Netlify, go to User Settings -> Applications -> Personal Access Tokens.")
        token = input("Enter your Netlify Personal Access Token: ").strip()
        if not token:
            print("Error: API Token is required.")
            return

        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json"
        }

        # 3. Create or Update Site
        choice = input("\nDo you want to:\n [1] Create a new Netlify site and deploy to it (Default)\n [2] Deploy to an existing site\nEnter option (1 or 2): ").strip()
        
        site_id = None
        if choice == "2":
            site_id = input("Enter your Netlify Site ID (API ID): ").strip()
            if not site_id:
                print("Error: Site ID is required for existing site deployment.")
                return
        else:
            print("\nCreating a new site on Netlify...")
            create_site_url = "https://api.netlify.com/api/v1/sites"
            
            # Send empty dict to let Netlify auto-generate a site name
            payload = json.dumps({}).encode('utf-8')
            status, res_body = make_request(create_site_url, method="POST", headers=headers, data=payload)
            
            if status == 201:
                res_data = json.loads(res_body)
                site_id = res_data.get("id")
                site_name = res_data.get("name")
                print(f"Successfully created site: {site_name} (Site ID: {site_id})")
            else:
                print(f"Failed to create new site (Status {status}): {res_body}")
                return

        # 4. Upload zip file to deploy
        print("\nUploading files and deploying to Netlify...")
        deploy_url = f"https://api.netlify.com/api/v1/sites/{site_id}/deploys"
        
        deploy_headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/zip"
        }
        
        with open(ZIP_NAME, "rb") as f:
            zip_data = f.read()
            
        status, res_body = make_request(deploy_url, method="POST", headers=deploy_headers, data=zip_data)
        
        if status in (200, 201):
            res_data = json.loads(res_body)
            ssl_url = res_data.get("ssl_url") or res_data.get("url")
            print("\n" + "=" * 60)
            print("🎉 DEPLOYMENT SUCCESSFUL!")
            print(f"👉 Live Website URL: {ssl_url}")
            print(f"👉 Netlify Site ID:   {site_id}")
            print("=" * 60)
        else:
            print(f"\nFailed to deploy (Status {status}): {res_body}")
            
    finally:
        # Clean up zip
        if os.path.exists(ZIP_NAME):
            os.remove(ZIP_NAME)
            print("\nCleaned up temporary ZIP archive.")

if __name__ == "__main__":
    main()
