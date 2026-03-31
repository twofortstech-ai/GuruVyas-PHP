import requests
import sys
from datetime import datetime
import json

class GuruVyasAPITester:
    def __init__(self, base_url="https://guru-shishya-digital.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   Response: List with {len(response_data)} items")
                    elif isinstance(response_data, dict):
                        print(f"   Response keys: {list(response_data.keys())}")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test("Root API Endpoint", "GET", "", 200)

    def test_contact_form_submission(self):
        """Test contact form submission"""
        contact_data = {
            "name": "Test Student",
            "email": "test@example.com",
            "phone": "+91 9876543210",
            "grade": "Class X",
            "area_of_interest": "Mathematics",
            "message": "I would like to know more about your coaching classes."
        }
        return self.run_test("Contact Form Submission", "POST", "contact", 200, contact_data)

    def test_get_contacts(self):
        """Test getting all contacts"""
        return self.run_test("Get All Contacts", "GET", "contacts", 200)

    def test_get_blogs(self):
        """Test getting blog posts"""
        success, response = self.run_test("Get Blog Posts", "GET", "blogs", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} blog posts")
            if len(response) > 0:
                blog = response[0]
                required_fields = ['id', 'title', 'author', 'category', 'excerpt']
                missing_fields = [field for field in required_fields if field not in blog]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in blog: {missing_fields}")
                else:
                    print(f"   ✅ Blog structure looks good")
        return success, response

    def test_get_faculty(self):
        """Test getting faculty data"""
        success, response = self.run_test("Get Faculty Data", "GET", "faculty", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} faculty members")
            if len(response) > 0:
                faculty = response[0]
                required_fields = ['id', 'name', 'designation', 'specialization', 'experience']
                missing_fields = [field for field in required_fields if field not in faculty]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in faculty: {missing_fields}")
                else:
                    print(f"   ✅ Faculty structure looks good")
        return success, response

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test POST status
        status_data = {
            "client_name": "test_client"
        }
        success, _ = self.run_test("Create Status Check", "POST", "status", 200, status_data)
        
        # Test GET status
        success2, _ = self.run_test("Get Status Checks", "GET", "status", 200)
        
        return success and success2

    def test_get_testimonials(self):
        """Test getting testimonials"""
        success, response = self.run_test("Get Testimonials", "GET", "testimonials", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} testimonials")
            if len(response) >= 6:
                print(f"   ✅ Expected 6 testimonials, found {len(response)}")
            else:
                print(f"   ⚠️  Expected 6 testimonials, found {len(response)}")
            
            if len(response) > 0:
                testimonial = response[0]
                required_fields = ['id', 'name', 'grade', 'rating', 'text', 'year', 'image_url']
                missing_fields = [field for field in required_fields if field not in testimonial]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in testimonial: {missing_fields}")
                else:
                    print(f"   ✅ Testimonial structure looks good")
                    print(f"   Sample: {testimonial['name']} - {testimonial['grade']} - {testimonial['rating']} stars")
        return success, response

    def test_admin_login(self):
        """Test admin login functionality"""
        # Test with correct password
        login_data = {"password": "guruvyas2024"}
        success, response = self.run_test("Admin Login (Correct Password)", "POST", "admin/login", 200, login_data)
        
        admin_token = None
        if success and response.get('success'):
            admin_token = response.get('token')
            print(f"   ✅ Login successful, token received: {admin_token[:10]}...")
        else:
            print(f"   ❌ Login failed: {response.get('message', 'Unknown error')}")
        
        # Test with incorrect password
        wrong_login_data = {"password": "wrongpassword"}
        success2, response2 = self.run_test("Admin Login (Wrong Password)", "POST", "admin/login", 200, wrong_login_data)
        
        if success2 and not response2.get('success'):
            print(f"   ✅ Correctly rejected wrong password")
        else:
            print(f"   ⚠️  Should have rejected wrong password")
        
        return success and success2, admin_token

    def test_admin_leads_endpoints(self, admin_token):
        """Test admin leads endpoints"""
        if not admin_token:
            print("   ❌ No admin token available, skipping leads tests")
            return False
        
        headers = {
            'Content-Type': 'application/json',
            'X-Admin-Token': admin_token
        }
        
        # Test getting leads with valid token
        success1, response1 = self.run_test("Get Admin Leads (Valid Token)", "GET", "admin/leads", 200, headers=headers)
        
        if success1 and isinstance(response1, list):
            print(f"   Found {len(response1)} leads")
            if len(response1) > 0:
                lead = response1[0]
                required_fields = ['id', 'name', 'email', 'phone', 'grade', 'area_of_interest', 'status', 'created_at']
                missing_fields = [field for field in required_fields if field not in lead]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in lead: {missing_fields}")
                else:
                    print(f"   ✅ Lead structure looks good")
        
        # Test getting leads without token
        success2, _ = self.run_test("Get Admin Leads (No Token)", "GET", "admin/leads", 401)
        
        # Test updating lead status (if we have leads)
        success3 = True
        if success1 and isinstance(response1, list) and len(response1) > 0:
            lead_id = response1[0]['id']
            update_data = {"status": "contacted"}
            success3, _ = self.run_test(f"Update Lead Status (ID: {lead_id})", "PUT", f"admin/leads/{lead_id}/status", 200, update_data, headers)
        
        return success1 and success2 and success3

    def run_all_tests(self):
        """Run all backend API tests"""
        print("🚀 Starting Guru Vyas Academy Backend API Tests")
        print("=" * 60)

        # Test all endpoints
        self.test_root_endpoint()
        self.test_contact_form_submission()
        self.test_get_contacts()
        self.test_get_blogs()
        self.test_get_faculty()
        self.test_status_endpoints()
        
        # Test new features
        self.test_get_testimonials()
        admin_success, admin_token = self.test_admin_login()
        if admin_success:
            self.test_admin_leads_endpoints(admin_token)

        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary:")
        print(f"   Tests Run: {self.tests_run}")
        print(f"   Tests Passed: {self.tests_passed}")
        print(f"   Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"   Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")

        if self.failed_tests:
            print(f"\n❌ Failed Tests:")
            for failure in self.failed_tests:
                print(f"   - {failure.get('test', 'Unknown')}: {failure.get('error', failure.get('response', 'Unknown error'))}")

        return self.tests_passed == self.tests_run

def main():
    tester = GuruVyasAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())