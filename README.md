
📌 Steps to Implement Multer Middleware

1. Ensure Upload Directory Exists
* Sabse pehle ek folder banao (e.g., uploads/) jisme tumhare files save honge
* Agar folder exist nahi karta, toh tum code se bhi check karke bana sakte ho using fs

2. Multer Storage Configuration
* Yaha decide karna hota hai ki file kaha aur kaise store hogi.
* Example: Filename ke saath Date.now() lagao taki duplicate file na ho

3. File Filter (only specific file types allow karna)
* Agar tum sirf images allow karna chahte ho (jpg, png, jpeg), toh filter lagao.

4. Export Multer Middleware
* Ab isko ek middleware bana ke export kar do, taki routes me easily use kar sake

📌 Controller me File Upload Handling
 

step 1: req.files se Multiple File Uploads Handle Karna
* Agar tum route me upload.fields() use kar rahe ho, toh multer req.files me object provide karta hai.
* Ye object keys = field names aur values = array of files hote hain.
* Is route me: profilePic → ek file array me store hogi or coverPic → ek file array me store hogi

step 2: Correct Field Name ka importance

* Tumhara frontend form me jo input ka name hai, wahi field name tumhare controller me match karna chahiye.
* Agar mismatch hua → tumhe undefined milega aur file upload properly link nahi hogi.


<input type="file" name="profilePic" />
<input type="file" name="coverPic" />

const profilePicFile = req.files?.["profilePic"]?.[0];
const coverPicFile   = req.files?.["coverPic"]?.[0];

step 3: Optional chaining & safety check
* Agar user ne file upload na ki ho, req.files["fieldName"] undefined hoga.
* ?.[0] lagane se crash nahi hota aur hum easily handle kar sakte hain.
