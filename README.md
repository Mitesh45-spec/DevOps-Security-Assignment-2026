# DevOps Security Assignment - GET 2026

## [cite_start]AI Usage Log (Mandatory) [cite: 62]
### [cite_start]1. The AI Prompt Used [cite: 63]
"I am a DevOps Engineer. My Trivy scan flagged my Terraform code because I have Port 22 (SSH) open to 0.0.0.0/0. Explain the risks and rewrite my Terraform code to be secure."

### [cite_start]2. Summary of Identified Risks [cite: 64]
* [cite_start]**Public Exposure:** Port 22 open to `0.0.0.0/0` allows anyone on the internet to attempt SSH login[cite: 24].
* **Brute Force Risk:** Attackers can use automated scripts to guess passwords.

### [cite_start]3. AI-Recommended Fixes [cite: 65, 8]
The AI suggested restricting the `cidr_blocks` from `0.0.0.0/0` to a specific trusted IP and ensuring the application port (8080) remains accessible for the web traffic.

## [cite_start]Screenshots [cite: 73]
* [cite_start]**Failing Jenkins Scan:** [Link to your image_c9b367.png] [cite: 60, 75]
* [cite_start]**Passing Jenkins Scan:** [Add screenshot after running 'exit 0' in pipeline] [cite: 61, 74]# DevOps-Security-Assignment-2026
