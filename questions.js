window.questions = [
  {
    "number": "1",
    "question": "You have been asked to create an account group and assign three accounts which belong to a cluster. When you try to create a new group, you receive an unauthorized error; however, you are able to edit other aspects of the account properties. Which safe permission do you need to manage account groups?",
    "options": [
      {
        "value": "A",
        "text": "create folders"
      },
      {
        "value": "B",
        "text": "specify next account content"
      },
      {
        "value": "C",
        "text": "rename accounts"
      },
      {
        "value": "D",
        "text": "manage safe"
      }
    ],
    "explanation": "To manage account groups, you need the manage safe permission, which allows you to create, update, and delete account groups in a safe. The other permissions are not related to account groups. The create folders permission allows you to create folders in a safe. The specify next account content permission allows you to specify the next password or SSH key for an account. The rename accounts permission allows you to rename accounts in a safe. References: Manage account groups, Safe member permissions ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "2",
    "question": "Which Cyber Are components or products can be used to discover Windows Services or Scheduled Tasks that use privileged accounts? Select all that apply.",
    "options": [
      {
        "value": "A",
        "text": "Discovery and Audit (DMA)"
      },
      {
        "value": "B",
        "text": "Auto Detection (AD)"
      },
      {
        "value": "C",
        "text": "Export Vault Data (EVD)"
      },
      {
        "value": "D",
        "text": "On Demand Privileges Manager (OPM)"
      },
      {
        "value": "E",
        "text": "Accounts Discovery"
      }
    ],
    "explanation": "Discovery and Audit (DMA), Auto Detection (AD), and Accounts Discovery are CyberArk components or products that can be used to discover Windows Services or Scheduled Tasks that use privileged accounts. * Discovery and Audit (DMA) is a tool that scans Windows servers and workstations to identify privileged accounts that are used by Windows Services or Scheduled Tasks. DMA can also generate reports on the usage and risks of these accounts. * Auto Detection (AD) is a feature of the CyberArk Privileged Account Security Solution that automatically detects and onboards privileged accounts that are used by Windows Services or  Scheduled Tasks. AD can also monitor and rotate the passwords of these accounts. * Accounts Discovery is a feature of the CyberArk Privileged Account Security Solution that scans the network to discover privileged accounts on various platforms, including Windows. Accounts Discovery can also identify accounts that are used by Windows Services or Scheduled Tasks. References: * : Discovery and Audit (DMA) User Guide * : Auto Detection Implementation Guide * : Accounts Discovery Implementation Guide ",
    "answer": [
      "A",
      "B",
      "E"
    ]
  },
  {
    "number": "3",
    "question": "What is the purpose of the Interval setting in a CPM policy?",
    "options": [
      {
        "value": "A",
        "text": "To control how often the CPM looks for System Initiated CPM work."
      },
      {
        "value": "B",
        "text": "To control how often the CPM looks for User Initiated CPM work."
      },
      {
        "value": "C",
        "text": "To control how long the CPM rests between password changes."
      },
      {
        "value": "D",
        "text": "To control the maximum amount of time the CPM will wait for a password change to complete."
      }
    ],
    "explanation": "The Interval setting in a CPM policy is used to control how often the CPM looks for System Initiated CPM work, such as password changes, verifications, and reconciliations. The Interval setting defines the frequency, in minutes, that the CPM will check the accounts that are associated with the policy and perform the required actions. For example, if the Interval is set to 60, the CPM will check the accounts every hour and change, verify, or reconcile the passwords according to the policy settings. The Interval setting does not affect User Initiated CPM work, such as manual password changes or retrievals, which are performed immediately upon request. The Interval setting also does not control how long the CPM rests between password changes or the maximum amount of time the CPM will wait for a password change to complete. These parameters are configured in the CPM.ini file, which is stored in the root folder of the <CPM username> Safe. References: * [Defender PAM eLearning Course], Module 5: Password Management, Lesson 5.1: CPM Policies, Slide 9: CPM Policy Settings * [Defender PAM Sample Items Study Guide], Question 4: CPM Policy Settings * [CyberArk Documentation Portal], CyberArk Privileged Access Security Implementation Guide, Chapter 5: Managing Passwords, Section: CPM Policy Settings, Subsection: Interval  NEW QUESTIONS: 4 Match each key to its recommended storage location.  Answer:  Explanation  * The recommended storage locations for each key are as follows: * Recovery Private Key: It is recommended to store the Recovery Private Key on the Vault Server Disk Drive. This is because the Recovery Private Key is used to decrypt the data stored in the Vault. * Recovery Public Key: It is recommended to store the Recovery Public Key in a Hardware Security Module. This is because the Recovery Public Key is used to encrypt the data stored in the Vault. * Server Key: It is recommended to store the Server Key in a Physical Safe. This is because the Server Key is used to open the Vault, much like the key of a physical Vault. The key is required to start the Vault, after which the Server Key can be removed until the Server is restarted. When the Vault is stopped, the information stored in the Vault is completely inaccessible without that key.  * SSH Keys: It is recommended to store the SSH Keys in the Vault. This is because the SSH Keys are used to connect to remote machines using the SSH protocol. The Vault can manage the passwords and sessions for the SSH Keys and provide secure access to the target systems. References: Server keys - CyberArk, Cyberark Key Storage Plugin (Enterprise) \u2013 Rundeck ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "7",
    "question": "What is the name of the Platform parameters that controls how long a password will stay valid when One Time Passwords are enabled via the Master Policy?",
    "options": [
      {
        "value": "A",
        "text": "Min Validity Period"
      },
      {
        "value": "B",
        "text": "Interval"
      },
      {
        "value": "C",
        "text": "Immediate Interval"
      },
      {
        "value": "D",
        "text": "Timeout"
      }
    ],
    "explanation": "The name of the Platform parameter that controls how long a password will stay valid when One Time Passwords are enabled via the Master Policy is Min Validity Period. This parameter defines the number of minutes to wait from the last retrieval of the account until it is replaced. This gives the user a minimum period to be able to use the password before it is changed by the CPM. The Min Validity Period parameter can be configured in the Platform Management settings for each platform that supports One Time Passwords. The default value is 60 minutes, but it can be modified according to the organization's security policy1. The Min Validity Period parameter is also used to release exclusive accounts automatically1. References: * 1: Privileged Account Management, Min Validity Period subsection ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "8",
    "question": "When a group is granted the 'Authorize Account Requests' permission on a safe Dual Control requests must be approved by",
    "options": [
      {
        "value": "A",
        "text": "Any one person from that group"
      },
      {
        "value": "B",
        "text": "Every person from that group"
      },
      {
        "value": "C",
        "text": "The number of persons specified by the Master Policy"
      },
      {
        "value": "D",
        "text": "That access cannot be granted to groups"
      }
    ],
    "explanation": "When a group is granted the 'Authorize Account Requests' permission on a safe, dual control requests must be approved by the number of persons specified by the Master Policy. This means that the request will be sent to all the members of the group, but only a certain number of them need to confirm it for the request to be authorized. The Master Policy defines the number of required approvers for each level of confirmation, as well as the number of levels. For example, if the Master Policy requires two approvers at the first level and one approver at the second level, then the request will be sent to the group and two members of the group must confirm it before it is sent to the second level of confirmation, where one more approver is needed. References: * Request access * Safe Members * CyberArk Defender - PAM Exam Practice Test  NEW QUESTIONS: 9 A user needs to view recorded sessions through the PVWA. Without giving auditor access, which safes does a user need access to view PSM recordings? (Choose two.) A. Recordings safe B. Safe the account is in C. System safe D. PVWAConfiguration safe E. VaultInternal safe  Answer: A,B Explanation To view recorded sessions through the PVWA without having auditor access, a user needs access to two specific safes: the Recordings safe and the safe the account is in. The Recordings safe is where the PSM session recordings are stored, and users need permission to access this safe to view the recordings. Additionally, users need access to the safe where the account associated with the recorded session is stored, as this is where the session details and permissions are managed12. References: * CyberArk Docs - Configure video and text recordings3 * CyberArk Community - Viewing PSM recorded sessions1 ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "10",
    "question": "Users are unable to launch Web Type Connection components from the PSM server. Your manager asked you to open the case with CyberArk Support. Which logs will help the CyberArk Support Team debug the issue? (Choose three.)",
    "options": [
      {
        "value": "A",
        "text": "PSMConsole.log"
      },
      {
        "value": "B",
        "text": "PSMDebug.log"
      },
      {
        "value": "C",
        "text": "PSMTrace.log"
      },
      {
        "value": "D",
        "text": "<Session_ID>.Component.log"
      },
      {
        "value": "E",
        "text": "PMconsole.log"
      },
      {
        "value": "F",
        "text": "ITAlog.log"
      }
    ],
    "explanation": "When users are unable to launch Web Type Connection components from the PSM server, the CyberArk Support Team will require specific logs to debug the issue. The logs that are typically helpful in such cases include:  * PSMConsole.log: This log file contains informational messages and errors related to the PSM function, which can help identify issues with the PSM server's operation1. * PSMTrace.log: This log file includes errors and trace messages, which can provide detailed insights into the issues occurring during the PSM server's processes1. * <Session_ID>.Component.log: This log file contains errors and trace messages related to the connection component, which can be crucial for troubleshooting issues with launching Web Type Connection components1. These logs can provide the necessary information to understand the problem and assist the support team in resolving the issue effectively. References: * CyberArk's official documentation on PSM for Web Troubleshooting, which outlines the types of logs available and their purposes in the troubleshooting process1. * Additional resources on managing and interpreting PSM logs, which provide guidance on using logs for diagnosing and resolving issues with the PSM server2 ",
    "answer": [
      "A",
      "C",
      "D"
    ]
  },
  {
    "number": "11",
    "question": "When an account is unable to change its own password, how can you ensure that password reset with the reconcile account is performed each time instead of a change?",
    "options": [
      {
        "value": "A",
        "text": "Set the parameter RCAllowManualReconciliation to Yes."
      },
      {
        "value": "B",
        "text": "Set the parameter ChangePasswordinResetMade to Yes."
      },
      {
        "value": "C",
        "text": "Set the parameter IgnoreReconcileOnMissingAccount to No."
      },
      {
        "value": "D",
        "text": "Set the UnlockUserOnReconcile to Yes."
      }
    ],
    "explanation": "In CyberArk's Privileged Access Management (PAM), when an account cannot change its own password, setting the parameter IgnoreReconcileOnMissingAccount to No ensures that the reconcile account is used for password reset. This is because the reconcile account has the necessary permissions to reset the password when the primary account cannot do so. References: The information provided is based on general knowledge of CyberArk PAM best practices and is not taken from any specific CyberArk Defender PAM course or learning resources. ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "12",
    "question": "Which combination of Safe member permissions will allow end users to log in to a remote machine transparently but NOT show or copy the password?",
    "options": [
      {
        "value": "A",
        "text": "Use Accounts, Retrieve Accounts, List Accounts"
      },
      {
        "value": "B",
        "text": "Use Accounts, List Accounts"
      },
      {
        "value": "C",
        "text": "Use Accounts"
      },
      {
        "value": "D",
        "text": "List Accounts, Retrieve Accounts"
      }
    ],
    "explanation": "The Use Accounts permission enables Safe members to log in to a remote machine through a PSM connection from the Accounts List or the Account Details page. The List Accounts permission enables Safe members to view the Accounts list. However, to show or copy the password, the Safe members also need the Retrieve Accounts permission, which allows them to view and copy the account value in the Account Details page or the Accounts list. Therefore, the combination of Use Accounts and List Accounts will allow end users to log in to a remote machine transparently but not show or copy the password. References: * Safe Members - CyberArk1, section \"Permissions\" * Safes and Safe members - CyberArk2, section \"Safe members overview\" ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "13",
    "question": "What is the primary purpose of One Time Passwords?",
    "options": [
      {
        "value": "A",
        "text": "Reduced risk of credential theft"
      },
      {
        "value": "B",
        "text": "More frequent password changes"
      },
      {
        "value": "C",
        "text": "Non-repudiation (individual accountability)"
      },
      {
        "value": "D",
        "text": "To force a 'collusion to commit' fraud ensuring no single actor may use a password without authorization."
      }
    ],
    "explanation": "One Time Passwords (OTPs) are passwords that are valid for only one use or a limited time period. The primary purpose of OTPs is to reduce the risk of credential theft, which is a common attack vector for hackers and malicious insiders. By using OTPs, the exposure of the credentials is minimized, and the attacker cannot reuse the stolen password to access the target system. OTPs also enhance the security of the authentication process, as they add an extra layer of verification to the user's identity. OTPs can be generated by various methods, such as SMS, email, hardware tokens, software tokens, etc1. The other options are not the primary purpose of OTPs, because: * B. More frequent password changes. This is not the primary purpose of OTPs, but a consequence of using them. OTPs require more frequent password changes, as they expire after one use or a limited time period. However, this is not the main goal of using OTPs, but rather a means to achieve the goal of reducing the risk of credential theft. * C. Non-repudiation (individual accountability). This is not the primary purpose of OTPs, but a benefit of using them. Non-repudiation means that the user cannot deny performing an action or accessing a resource, as there is sufficient evidence to prove their identity and activity. OTPs can help achieve non-repudiation, as they are unique and personal to each user, and can be traced back to the user's device or account. However, this is not the main goal of using OTPs, but rather an advantage of using them. * D. To force a 'collusion to commit' fraud ensuring no single actor may use a password without  authorization. This is not the primary purpose of OTPs, but a feature of using them. OTPs can help prevent unauthorized access to privileged accounts, as they require the user to have both the OTP and * the regular password to access the target system. This means that no single actor can use the password without authorization, as they would need the cooperation of another actor who has the OTP. However, this is not the main goal of using OTPs, but rather a capability of using them. References: * 1: One-time password ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "14",
    "question": "You are creating a shared safe for the help desk. What must be considered regarding the naming convention?",
    "options": [
      {
        "value": "A",
        "text": "Ensure your naming convention is no longer than 20 characters."
      },
      {
        "value": "B",
        "text": "Combine environments, owners and platforms to minimize the total number of safes created."
      },
      {
        "value": "C",
        "text": "Safe owners should determine the safe name to enable them to easily remember it."
      },
      {
        "value": "D",
        "text": "The use of these characters V:*<>\".| is not allowed."
      }
    ],
    "explanation": "When creating a shared safe for the help desk in CyberArk's Privileged Access Management (PAM), it is important to adhere to the naming conventions set forth by CyberArk. One of the key considerations is that certain characters are not permitted in the safe name. Specifically, the characters V:*<>\".| are not allowed in the naming of safes. This is to ensure compatibility and prevent issues with the file system or the CyberArk application itself, as these characters may interfere with normal operations or be reserved for specific functions within the operating system or the application. References: The information regarding safe naming conventions is based on CyberArk's best practices and guidelines, which are detailed in the official CyberArk documentation and study guides. It is important to consult the CyberArk Defender PAM resources and documents to ensure compliance with these standards ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "15",
    "question": "If a user is a member of more than one group that has authorizations on a safe, by default that user is granted________.",
    "options": [
      {
        "value": "A",
        "text": "the vault will not allow this situation to occur."
      },
      {
        "value": "B",
        "text": "only those permissions that exist on the group added to the safe first."
      },
      {
        "value": "C",
        "text": "only those permissions that exist in all groups to which the user belongs."
      },
      {
        "value": "D",
        "text": "the cumulative permissions of all groups to which that user belongs."
      }
    ],
    "explanation": "When a user is a member of more than one group that has authorizations on a safe, by default that user is granted the cumulative permissions of all groups to which that user belongs. This means that the user will have the highest level of access that any of the groups have on the safe. For example, if one group has View and Retrieve permissions, and another group has Add and Delete permissions, the user will have View, Retrieve, Add, and Delete permissions on the safe. This is the default behavior of the vault, unless the Exclusive option is enabled on the safe. The Exclusive option restricts the user's permissions to only those of the group added to the safe first. References: * [Defender PAM eLearning Course], Module 3: Safes and Permissions, Lesson 3.2: Safe Permissions, Slide 8: Cumulative Permissions * [Defender PAM Sample Items Study Guide], Question 1: Safe Permissions * [CyberArk Documentation Portal], CyberArk Privileged Access Security Implementation Guide, Chapter 3: Managing Safes, Section: Safe Properties, Subsection: Exclusive ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "16",
    "question": "A new domain controller has been added to your domain. You need to ensure the CyberArk infrastructure can use the new domain controller for authentication. Which locations must you update?",
    "options": [
      {
        "value": "A",
        "text": "on the Vault server in Windows\\System32\\Etc\\Hosts and in the PVWA Application under Administration > LDAP Integration > Directories > Hosts"
      },
      {
        "value": "B",
        "text": "on the Vault server in Windows\\System32\\Etc\\Hosts and on the PVWA server in Windows\\System32\\Etc\\Hosts"
      },
      {
        "value": "C",
        "text": "in the Private Ark client under Tools > Administrative Tools > Directory Mapping"
      },
      {
        "value": "D",
        "text": "on the Vault server in the certificate store and on the PVWA server in the certificate store"
      }
    ],
    "explanation": "When a new domain controller is added to a domain, it is necessary to update the CyberArk infrastructure to ensure it can use the new domain controller for authentication. This involves updating the hosts file on the Vault server located at Windows\\System32\\Etc\\Hosts to include the new domain controller's details. Additionally, within the PVWA Application, you need to navigate to Administration > LDAP Integration > Directories > Hosts and update the information there as well. This ensures that both the Vault server and the PVWA Application are aware of the new domain controller and can authenticate against it1. References: * CyberArk's official documentation on configuring Active Directory integration, which includes details on setting up domain controllers for authentication2. * Information on adding Active Directory as a directory service in CyberArk Identity, which discusses the integration of domain controllers3.  NEW QUESTIONS: 17 You have been asked to identify the up or down status of Vault services. Which CyberArk utility can you use to accomplish this task? A. Vault Replicator B. PAS Reporter C. Remote Control Agent D. Syslog  Answer: C Explanation The Remote Control Agent (PARAgent) is a CyberArk utility that can be used to monitor the status of Vault services remotely. It can also perform other tasks, such as starting and stopping the Vault, backing up and restoring the Vault, and running other utilities. The PARAgent communicates with the Remote Control Client (PARClient), which is a graphical user interface that displays the Vault status and allows the user to execute commands on the Vault. The PARAgent can also send SNMP traps to a remote terminal if the Vault service is down. References: How do I monitor the Vault status remotely?, Monitor system health ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "19",
    "question": "You are concerned about the Windows Domain password changes occurring during business hours. Which settings must be updated to ensure passwords are only rotated outside of business hours?",
    "options": [
      {
        "value": "A",
        "text": "In the platform policy Automatic Password Management > Password Change > ToHour & FromHour"
      },
      {
        "value": "B",
        "text": "in the Master Policy Account Change Window > ToHour & From Hour"
      },
      {
        "value": "C",
        "text": "Administration Settings CPM Settings > ToHour & FromHour"
      },
      {
        "value": "D",
        "text": "On each individual account Edit > Advanced > ToHour & FromHour"
      }
    ],
    "explanation": "",
    "answer": [
      "B"
    ]
  },
  {
    "number": "21",
    "question": "You notice an authentication failure entry for the DR user in the ITALog. What is the correct process to fix this error? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "PrivateArk Client > Tools > Administrative Tools > Users and Groups > DR User > Update > Authentication > Update Password."
      },
      {
        "value": "B",
        "text": "Create a new credential file, on the DR Vault, using the CreateCredFile utility and the newly set password. . Create a new credential file, on the Primary Vault, using the CreateCredFile utility and the newly set password."
      },
      {
        "value": "C",
        "text": "PVWA > User Provisioning > Users and Groups > DR User > Update Password."
      },
      {
        "value": "D",
        "text": "PrivateArk Client > Tools > Administrative Tools > Users and Groups > PAReplicate User > Update > Authentication > Update Password."
      }
    ],
    "explanation": "When an authentication failure for the DR user is noticed in the ITALog, the correct process to fix this error involves two steps. First, you need to update the password for the DR user. This is done through the PrivateArk Client by navigating to Tools > Administrative Tools > Users and Groups > DR User >  Update > Authentication > Update Password. After updating the password, the next step is to create a new credential file on the DR Vault using the CreateCredFile utility with the newly set password. This ensures that the DR Vault has the updated credentials necessary for the DR user to authenticate successfully12. References: * CyberArk's official documentation on troubleshooting authentication issues, which includes steps on updating user passwords and creating new credential files1. * Community discussions and support articles on resolving DR user authentication failures, which provide practical insights and recommended actions2",
    "answer": [
      "A",
      "B"
    ]
  },
  {
    "number": "22",
    "question": "You want to create a new onboarding rule. Where do you accomplish this?",
    "options": [
      {
        "value": "A",
        "text": "In PVWA, click Reports > Unmanaged Accounts > Rules"
      },
      {
        "value": "B",
        "text": "In PVWA, click Options > Platform Management > Onboarding Rules"
      },
      {
        "value": "C",
        "text": "In PrivateArk, click Tools > Onboarding Rules"
      },
      {
        "value": "D",
        "text": "In PVWA, click Accounts > Onboarding Rules"
      }
    ],
    "explanation": "To create a new onboarding rule, you accomplish this in the Privileged Vault Web Access (PVWA) by navigating to Accounts > Onboarding Rules. Once there, you can click on Create rule to start the New onboarding rule wizard and proceed with the configuration of the rule. This process allows you to set up rules that automatically onboard newly discovered accounts, minimizing manual effort and reducing the chance of human error1. References: * CyberArk Docs - Onboarding rules",
    "answer": [
      "D"
    ]
  },
  {
    "number": "23",
    "question": "In the screenshot displayed, you just configured the usage in CyberArk and want to update its password.  What is the least intrusive way to accomplish this? ",
    "options": [
      {
        "value": "A",
        "text": "Use the \"change\" button on the usage's details page."
      },
      {
        "value": "B",
        "text": "Use the \"change\" button on the parent account's details page."
      },
      {
        "value": "C",
        "text": "Use the \"sync\" button on the usage's details page."
      },
      {
        "value": "D",
        "text": "Use the \"reconcile\" button on the parent account's details page."
      }
    ],
    "explanation": "A usage is a configuration that allows CyberArk to manage passwords for files, such as XML or INI files, that are stored on remote machines. A usage is associated with a parent account, which is the account that has access to the file. To update the password of a usage, the least intrusive way is to use the \"sync\" button on the usage's details page. This will synchronize the password value between the Vault and the file, without changing the actual password. The \"change\" button will initiate a password change process by the CPM, which will generate a new random password for the usage and the file. The \"reconcile\" button will initiate a password reconcile process by the CPM, which will use a reconcile account to reset the password of the usage and the file to the value stored in the Vault. References: Usages, Manage passwords for usages ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "24",
    "question": "What do you need on the Vault to support LDAP over SSL?",
    "options": [
      {
        "value": "A",
        "text": "CA Certificate(s) used to sign the External Directory certificate Most Voted"
      },
      {
        "value": "B",
        "text": "RECPRV.key"
      },
      {
        "value": "C",
        "text": "a private key for the external directory"
      },
      {
        "value": "D",
        "text": "self-signed Certificate(s) for the Vault"
      }
    ],
    "explanation": "To support LDAP over SSL, the Vault requires the CA Certificate(s) that were used to sign the certificate of the External Directory. This is necessary to establish a trusted SSL connection between the Vault and the External Directory. The CA Certificate(s) must be imported into the Windows certificate store on the Vault machine to facilitate this SSL connection1. References: The information provided is based on general knowledge of CyberArk PAM best practices and the requirements for configuring LDAP over SSL as outlined in CyberArk's official documentation1. ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "25",
    "question": "For Digital Vault Cluster in a high availability configuration, how does the cluster determine if a node is down?",
    "options": [
      {
        "value": "A",
        "text": "The heartbeat s no longer detected on the private network."
      },
      {
        "value": "B",
        "text": "The shared storage array is offline."
      },
      {
        "value": "C",
        "text": "An alert is generated in the Windows Event log."
      },
      {
        "value": "D",
        "text": "The Digital Vault Cluster does not detect a node failure."
      }
    ],
    "explanation": "In a Digital Vault Cluster environment, each node has a Cluster Vault Manager (CVM) service that monitors the local resources and the status of the other node via a private network1. The CVM service sends a heartbeat signal to the other node every few seconds to check its availability2. If the heartbeat is not detected for a certain period of time, the CVM service assumes that the other node is down and triggers a failover process3. The failover process involves shutting down the resources on the failed node and starting them on the available node4. References: Digital Vault Cluster environment, CyberArk High-Availability Vault Cluster, Manage the CyberArk Digital Cluster Vault Server, Local resources failover process ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "26",
    "question": "It is possible to control the hours of the day during which a user may log into the vault.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "It is possible to control the hours of the day during which a user may log into the vault by using the Time Restrictions feature. This feature allows administrators to define the days and times that users  can access the vault. Users who try to log in outside the permitted hours will be denied access and receive a message informing them of the restriction. Time restrictions can be applied to individual users or groups of users. References: * [Defender PAM eLearning Course], Module 3: Safes and Permissions, Lesson 3.3: User Management, Slide 7: Time Restrictions * [Defender PAM Sample Items Study Guide], Question 2: Time Restrictions * [CyberArk Documentation Portal], CyberArk Privileged Access Security Implementation Guide, Chapter 4: Managing Users and Groups, Section: Time Restrictions ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "27",
    "question": "Which of the following are secure options for storing the contents of the Operator CD, while still allowing the contents to be accessible upon a planned Vault restart? (Choose three.)",
    "options": [
      {
        "value": "A",
        "text": "Store the CD in a physical safe and mount the CD every time Vault maintenance is performed"
      },
      {
        "value": "B",
        "text": "Copy the entire contents of the CD to the system Safe on the Vault"
      },
      {
        "value": "C",
        "text": "Copy the entire contents of the CD to a folder on the Vault Server and secure it with NTFS permissions"
      },
      {
        "value": "D",
        "text": "Store the server key in a Hardware Security Module (HSM) and copy the rest the keys from the CD to a folder on the Vault Server and secure it with NTFS permissions"
      }
    ],
    "explanation": "* A. Store the CD in a physical safe and mount the CD every time Vault maintenance is performed. This option ensures that the CD is kept in a secure location when not in use, and that the keys are available when needed. This is the default option suggested by CyberArk1. * B. Copy the entire contents of the CD to the system Safe on the Vault. This option allows the Vault to access the keys from the system Safe, which is a special Safe that stores the Vault configuration files and keys. The system Safe is encrypted and protected by the Vault, and can only be accessed by authorized users2. * D. Store the server key in a Hardware Security Module (HSM) and copy the rest the keys from the CD to a folder on the Vault Server and secure it with NTFS permissions. This option provides an additional layer of security for the server key, which is the most critical key for the Vault. An HSM is a physical device that stores and manages cryptographic keys in a tamper-resistant and isolated environment. The Vault can integrate with an HSM to store and retrieve the server key3. The rest of the keys can be stored in a folder on the Vault Server and secured with NTFS permissions, which restrict access to authorized users and groups. The following option is not secure and should be avoided: * C. Copy the entire contents of the CD to a folder on the Vault Server and secure it with NTFS permissions. This option exposes the keys to potential risks, such as unauthorized access, data corruption, or deletion. NTFS permissions are not sufficient to protect the keys from malicious or accidental actions. Moreover, this option does not comply with the CyberArk best practices, which recommend to store the keys on a removable media or an HSM  NEW QUESTIONS: 28 A Vault Administrator team member can log in to CyberArk, but for some reason, is not given Vault Admin rights. Where can you check to verify that the Vault Admins directory mapping points to the correct AD group? A. PVWA > User Provisioning > LDAP Integration > Mapping Criteria B. PVWA > User Provisioning > LDAP Integration > Map Name C. PVWA > Administration > LDAP Integration > Mappings D. PVWA > Administration > LDAP Integration > AD Groups  Answer: C Explanation The directory mappings are the rules that define how users and groups from an external directory, such as Active Directory (AD), are mapped to roles and authorizations in CyberArk. To verify that the Vault Admins directory mapping points to the correct AD group, you need to check the Mappings page in the PVWA. This page displays the list of existing directory mappings in the Vault and their properties, such as mapping name, LDAP branch, domain groups, and mapping authorizations. You can edit or delete a directory mapping from this page, or create a new one using the Create Directory Mapping button. References: Directory Maps, Create directory mapping, Get directory mapping list ",
    "answer": [
      "A",
      "B",
      "D"
    ]
  },
  {
    "number": "29",
    "question": "PSM captures a record of each command that was executed in Unix.",
    "options": [
      {
        "value": "A",
        "text": "TRIE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "PSM captures a record of each command that was executed in Unix by using the SSH text recorder. This is a feature that enables PSM to record all the keystrokes that are typed during privileged sessions on SSH connections, including Unix systems. The SSH text recorder can be configured in the Platform Management settings for each platform that uses the SSH protocol. The text recordings are stored and protected in the Vault server and are accessible to authorized auditors. The text recordings can also be used for auditing and compliance purposes, as they provide a detailed trace of the actions performed by the users on the target systems1. References: * 1: Introduction to PSM for SSH, How it works subsection, Text recordings paragraph ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "30",
    "question": "During a High Availability node switch you notice an error and the Cluster Vault Manager Utility  fails back to the original node. Which log files should you check to investigate the cause of the issue? (Choose three.)",
    "options": [
      {
        "value": "A",
        "text": "CyberArk Webconsole.log"
      },
      {
        "value": "B",
        "text": "VaultDB.log"
      },
      {
        "value": "C",
        "text": "PM_Error.log"
      },
      {
        "value": "D",
        "text": "ITALog.log"
      },
      {
        "value": "E",
        "text": "ClusterVault.console.log"
      },
      {
        "value": "F",
        "text": "logiccontainer.log"
      }
    ],
    "explanation": "During a High Availability (HA) node switch, if an error occurs and the Cluster Vault Manager Utility fails back to the original node, you should check the following log files to investigate the cause of the issue: * VaultDB.log: This log file contains information related to the database operations within the CyberArk Vault. It can provide insights into any issues that may have occurred during the database transactions at the time of the node switch1. * PM_Error.log: The PM_Error.log file records errors encountered by the Password Manager (PM) during its operations. This log can help identify any issues related to password management that might have contributed to the failure of the node switch1. * ClusterVault.console.log: The ClusterVault.console.log file includes error, warning, and information messages from the CyberArk Digital Cluster Vault. It is used for advanced troubleshooting and can reveal details about the error that caused the failback to the original node2. References: * CyberArk Docs - Troubleshooting High Availability issues1 * CyberArk Docs - Monitoring the CyberArk Digital Cluster Vault Server2 ",
    "answer": [
      "B",
      "C",
      "E"
    ]
  },
  {
    "number": "31",
    "question": "According to the DEFAULT Web Options settings, which group grants access to the REPORTS page?",
    "options": [
      {
        "value": "A",
        "text": "PVWAUsers"
      },
      {
        "value": "B",
        "text": "Vault Admins"
      },
      {
        "value": "C",
        "text": "Auditors"
      },
      {
        "value": "D",
        "text": "PVWAMonitor"
      }
    ],
    "explanation": "According to the CyberArk Defender-PAM study guide, the REPORTS page is used to generate reports on various aspects of the CyberArk Privileged Access Management Solution, such as user activity,  password usage, and compliance status. The default group that grants access to the REPORTS page is the Auditors group, which is a built-in group in the Vault that has the AuditUsers authorization. Members of the Auditors group can view and generate reports, but cannot modify them. References: * CyberArk Defender-PAM study guide, page 17, section 3.2.1 * CyberArk Privileged Access Security Documentation, page 48, section 2.3.2.1 ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "32",
    "question": "How much disk space do you need on the server for a PAReplicate?",
    "options": [
      {
        "value": "A",
        "text": "500 GB"
      },
      {
        "value": "B",
        "text": "1 TB"
      },
      {
        "value": "C",
        "text": "same as disk size on Satellite Vault"
      },
      {
        "value": "D",
        "text": "same as disk size on Primary Vault"
      }
    ],
    "explanation": "The PAReplicate utility exports the Safe files from the CyberArk Vault to a computer on the local network where the Backup utility has been installed. The Safes are copied in a similar format and structure to the one in the Server. Therefore, the disk space required on the server for a PAReplicate is the same as the disk size on the Primary Vault1. References: Use the CyberArk Backup Process ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "33",
    "question": "Which user(s) can access all passwords in the Vault?",
    "options": [
      {
        "value": "A",
        "text": "Administrator"
      },
      {
        "value": "B",
        "text": "Any member of Vault administrators"
      },
      {
        "value": "C",
        "text": "Any member of auditors"
      },
      {
        "value": "D",
        "text": "Master"
      }
    ],
    "explanation": "According to the CyberArk Defender PAM documentation1, the Master user is the only user that can access all passwords in the Vault. The Master user is a special user that is created during the initial installation of the Vault and has full permissions on all Safes and accounts in the Vault. The Master user can also perform administrative tasks, such as backup and restore the Vault, change the Vault license, and manage the recovery key. The Master user is the only user that can log on to the Vault in case of a disaster using the recovery key. The Master user's password is not stored in the Vault and cannot be changed or retrieved by any other user. The Administrator user is a predefined user that is created during the initial installation of the Vault  and has the Vault Admin authorization. The Administrator user can perform administrative tasks, such as create and manage users and groups, define platforms and policies, and monitor Vault activity. However, the Administrator user cannot access any passwords in the Vault unless they are explicitly added as a member of a Safe that contains the passwords2. The Vault administrators group is a predefined group that is created during the initial installation of the Vault and has the Vault Admin authorization. The members of the Vault administrators group can perform the same administrative tasks as the Administrator user, but they cannot access any passwords in the Vault unless they are explicitly added as a member of a Safe that contains the passwords2. The auditors group is a predefined group that is created during the initial installation of the Vault and has the Audit Users authorization. The members of the auditors group can view and generate reports on the Vault activity, but they cannot access any passwords in the Vault unless they are explicitly added as a member of a Safe that contains the passwords2. References: * Master User - CyberArk * Predefined users and groups \u2013 CyberArk ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "35",
    "question": "What is the purpose of the CyberArk Event Notification Engine service?",
    "options": [
      {
        "value": "A",
        "text": "It sends email messages from the Central Policy Manager (CPM)"
      },
      {
        "value": "B",
        "text": "It sends email messages from the Vault"
      },
      {
        "value": "C",
        "text": "It processes audit report messages"
      },
      {
        "value": "D",
        "text": "It makes Vault data available to components"
      }
    ],
    "explanation": "The purpose of the CyberArk Event Notification Engine service is to send email notifications about Privileged Access Security solution activities automatically to predefined users. It is installed automatically as part of the Vault server installation as a service. The Event Notification Engine (ENE) can be configured to send email notifications for various events, such as password changes, password verifications, account onboarding, account deletion, audit reports, alerts, and more. The ENE can also support encrypted and authenticated email notifications, as well as high availability implementations1. References: * Event Notification Engine - CyberArk, section \"Event Notification Engine\" ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "36",
    "question": "By default, members of which built-in groups will be able to view and configure Automatic Remediation and Session Analysis and Response in the PVWA?",
    "options": [
      {
        "value": "A",
        "text": "Vault Admins"
      },
      {
        "value": "B",
        "text": "Security Admins"
      },
      {
        "value": "C",
        "text": "Security Operators"
      },
      {
        "value": "D",
        "text": "Auditors"
      }
    ],
    "explanation": "Security Admins are the built-in group that can view and configure Automatic Remediation and Session Analysis and Response in the PVWA. These features are part of the Privileged Threat Analytics (PTA) module, which is designed to detect and respond to anomalous activities and risky behaviors in the privileged environment. Security Admins have the permissions to access the PTA settings and configure the policies and actions for Automatic Remediation and Session Analysis and Response. References:  * Defender PAM Sample Items Study Guide, page 18, question 49 * Privileged Threat Analytics Implementation Guide, page 9, section \"Security Admins\" ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "37",
    "question": "Which statement is correct concerning accounts that are discovered, but cannot be added to the Vault by an automated onboarding rule?",
    "options": [
      {
        "value": "A",
        "text": "They are added to the Pending Accounts list and can be reviewed and manually uploaded."
      },
      {
        "value": "B",
        "text": "They cannot be onboarded to the Password Vault."
      },
      {
        "value": "C",
        "text": "They must be uploaded using third party tools."
      },
      {
        "value": "D",
        "text": "They are not part of the Discovery Process."
      }
    ],
    "explanation": "When accounts are discovered by CyberArk but do not match any automated onboarding rule, they are added to the Pending Accounts list. This allows administrators to review these accounts and decide whether to onboard them manually into the Vault. The Pending Accounts list serves as a holding area for accounts that require further review or do not meet the criteria set by existing onboarding rules1. References: * CyberArk's official documentation on Onboarding Rules, which explains the process of managing accounts that are discovered but not automatically onboarded1. ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "38",
    "question": "You received a notification from one of your CyberArk auditors that they are missing Vault level audit permissions. You confirmed that all auditors are missing the Audit Users Vault permission. Where do you update this permission for all auditors?",
    "options": [
      {
        "value": "A",
        "text": "Private Ark Client > Tools > Administrative Tools > Directory Mapping > Vault Authorizations"
      },
      {
        "value": "B",
        "text": "Private Ark Client > Tools > Administrative Tools > Users and Groups > Auditors > Authorizations tab"
      },
      {
        "value": "C",
        "text": "PVWA User Provisioning > LDAP integration > Vault Auditors Mapping > Vault Authorizations"
      },
      {
        "value": "D",
        "text": "PVWA> Administration > Configuration Options > LDAP integration > Vault Auditors Mapping > Vault Authorizations"
      }
    ],
    "explanation": "To update the Vault level audit permissions for all auditors, you would use the Private Ark Client. Specifically, you would navigate to the Tools menu, select Administrative Tools, then Users and Groups.  Within the Users and Groups section, you would select the Auditors group and go to the Authorizations tab. Here, you can manage and update the permissions for the Auditor group, including the Audit Users Vault permission. This ensures that all members of the Auditors group have the necessary permissions to perform their audit functions within the Vault1. References: * CyberArk's official documentation on predefined users and groups, which includes information on the Auditor user and the permissions associated with this role1. * Information on the administrative tools available in the Private Ark Client, which are used for managing users and groups, including auditors2.",
    "answer": [
      "B"
    ]
  },
  {
    "number": "39",
    "question": "A new colleague created a directory mapping between the Active Directory groups and the Vault. Where can the newly Configured directory mapping be tested?",
    "options": [
      {
        "value": "A",
        "text": "Connect to the Active Directory and ensure the organizational unit exists."
      },
      {
        "value": "B",
        "text": "Connect to Sailpoint (or similar tool) to ensure the organizational unit is correctly named; log in to the PVWA with \"Administrator\" and confirm authentication succeeds."
      },
      {
        "value": "C",
        "text": "Search for members that exist only in the mapping group to grant them safe permissions through the PVWA."
      },
      {
        "value": "D",
        "text": "Connect to the PrivateArk Client with the Administrator Account to see if there is a user in the Vault Admin Group."
      }
    ],
    "explanation": "The newly configured directory mapping can be tested by searching for members that exist only in the mapping group to grant them safe permissions through the PVWA (Privileged Vault Web Access). This process allows you to verify that the directory mapping is functioning correctly by ensuring that only the intended users, who are part of the specific Active Directory group, are granted access to the safes in the CyberArk Vault12. References: * CyberArk Docs - Create directory mapping1 * CyberArk Docs - Edit directory mapping3 * CyberArk Docs - LDAP Integration in PVWA ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "40",
    "question": "VAULT authorizations may be granted to_____.",
    "options": [
      {
        "value": "A",
        "text": "Vault Users"
      },
      {
        "value": "B",
        "text": "Vault Groups"
      },
      {
        "value": "C",
        "text": "LDAP Users"
      },
      {
        "value": "D",
        "text": "LDAP Groups"
      }
    ],
    "explanation": "Vault Authorizations * Can be assigned only to users (not groups). * Cannot be inherited via group membership. * Defined only via the Private Ark Client. Safe Auth * Assigned to users and/or groups. * Can be inherited via group membership. * Can be defined in the Private Ark Client or PVWA ",
    "answer": [
      "A",
      "C"
    ]
  },
  {
    "number": "41",
    "question": "Which onboarding method would you use to integrate CyberArk with your accounts provisioning process?",
    "options": [
      {
        "value": "A",
        "text": "Accounts Discovery"
      },
      {
        "value": "B",
        "text": "Auto Detection"
      },
      {
        "value": "C",
        "text": "Onboarding RestAPI functions"
      },
      {
        "value": "D",
        "text": "PTA Rules"
      }
    ],
    "explanation": "The Onboarding RestAPI functions are a set of web services that allow you to integrate CyberArk with your accounts provisioning process. You can use the Onboarding RestAPI functions to create, update, delete, or verify accounts in the CyberArk Vault, as well as to retrieve information about accounts, platforms, and safes. The Onboarding RestAPI functions are part of the Central Credential Provider component, which is installed on a dedicated server that communicates with the Vault. References: * [Defender PAM Course], Module 4: Onboarding Accounts, Lesson: Onboarding RestAPI Functions * [Onboarding RestAPI Functions Guide], Introduction",
    "answer": [
      "C"
    ]
  },
  {
    "number": "42",
    "question": "A user is receiving the error message \"ITATS006E Station is suspended for User jsmith\" when attempting to sign into the Password Vault Web Access (PVWA). Which utility would a Vault administrator use to correct this problem?",
    "options": [
      {
        "value": "A",
        "text": "createcredfile.exe"
      },
      {
        "value": "B",
        "text": "cavaultmanager.exe"
      },
      {
        "value": "C",
        "text": "PrivateArk"
      },
      {
        "value": "D",
        "text": "PVWA"
      }
    ],
    "explanation": "The PrivateArk is a utility that allows the Vault administrator to access and manage the Vault data, users, groups, policies, and settings. The PrivateArk can be used to correct the problem of a user receiving the error message \"ITATS006E Station is suspended for User jsmith\" when attempting to sign into the PVWA. The error message means that the user has exceeded the number of invalid password attempts and has been locked out from the Vault. To unlock the user, the Vault administrator can use the PrivateArk to activate the suspended station for the user in the Trusted Net Areas1. The other options are not utilities that can be used to correct this problem. The createcredfile.exe is a utility that creates a credential file for the CPM to connect to the target systems2. The cavaultmanager.exe is a utility that performs various Vault maintenance tasks, such as backup, restore, and encryption3. The PVWA is not a utility, but a web interface that allows the users to access and use the Vault features, such as managing accounts, requesting passwords, and initiating sessions. References: * Vault - ITATS006E Station is suspended for User Administrator - force.com, section \"Resolution\" * Create a Credential File - CyberArk, section \"Create a Credential File\" * Vault Maintenance - CyberArk, section \"Vault Maintenance\" * [Password Vault Web Access - CyberArk], section \"Password Vault Web Access\"",
    "answer": [
      "C"
    ]
  },
  {
    "number": "43",
    "question": "When Dual Control is enabled a user must first submit a request in the Password Vault Web Access (PVWA) and receive approval before being able to launch a secure connection via PSM for Windows (previously known as RDP Proxy).",
    "options": [
      {
        "value": "A",
        "text": "True"
      },
      {
        "value": "B",
        "text": "False, a user can submit the request after the connection has already been initiated via the PSM for Windows"
      }
    ],
    "explanation": "According to the CyberArk Defender PAM documentation1, when Dual Control is enabled, a user must first submit a request in the Password Vault Web Access (PVWA) and receive approval before being able to launch a secure connection via PSM for Windows (previously known as RDP Proxy). This is a security feature that ensures that passwords can only be retrieved after permission or 'confirmation' has been granted from an authorized Safe Owner(s). The user must specify the reason for accessing the account, whether they will access it once or multiple times, and the time period during which they will access it. The request is then sent to the authorized Safe Owners, who can either confirm or reject it. The number of confirmations required is defined in the Master Policy. Only after the user receives the required confirmations, they can activate the request and access the account through PSM for Windows. This way, Dual Control adds an additional measure of protection and accountability for accessing sensitive accounts.  NEW QUESTIONS: 44 Which parameter controls how often the CPM looks for Soon-to-be-expired Passwords that need to be changed. A. Interval B. The CPM does not change the password under this circumstance C. ImmediateInterval D. HeadStartInterval  Answer: D",
    "answer": [
      "A"
    ]
  },
  {
    "number": "45",
    "question": "The vault supports Subnet Based Access Control.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "According to the web page in the edge browser, the vault supports Subnet Based Access Control. This is a feature that allows you to restrict access to a key vault to a specified virtual network and subnet. You can also use firewall settings to deny internet traffic and allow only specific IP addresses. This way, you can enhance the security and privacy of your key vault data12 ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "47",
    "question": "Which permissions are needed for the Active Directory user required by the Windows Discovery process?",
    "options": [
      {
        "value": "A",
        "text": "Domain Admin"
      },
      {
        "value": "B",
        "text": "LDAP Admin"
      },
      {
        "value": "C",
        "text": "Read/Write"
      },
      {
        "value": "D",
        "text": "Read"
      }
    ],
    "explanation": "The Active Directory user required by the Windows Discovery process needs to have Read permissions in the OU to scan and all sub-OUs1. This allows the Discovery process to scan predefined machines for new and modified accounts and their dependencies without requiring elevated privileges such as Domain Admin or LDAP Admin rights. The Read permission is sufficient for the  Discovery process to retrieve the necessary information about the accounts that should be onboarded into the Vault. References: * CyberArk's official documentation on managing discovery processes outlines the permissions required for the Discovery process, including the need for Read permissions for the Active Directory user performing the discovery1. * Additional details on the required credentials for scanning and the Discovery process can be found in the supported target machines section of CyberArk's documentation2.",
    "answer": [
      "D"
    ]
  },
  {
    "number": "48",
    "question": "Secure Connect provides the following. Choose all that apply.",
    "options": [
      {
        "value": "A",
        "text": "PSM connections to target devices that are not managed by CyberArk."
      },
      {
        "value": "B",
        "text": "Session Recording"
      },
      {
        "value": "C",
        "text": "Real-time live session monitoring."
      },
      {
        "value": "D",
        "text": "PSM connections from a terminal without the need to login to the PVWA"
      }
    ],
    "explanation": "Secure Connect provides the following features: * A. PSM connections to target devices that are not managed by CyberArk. This is true, because Secure Connect is a feature that enables users to connect to target systems through PSM without storing the account credentials in the vault. Secure Connect allows users to provide their own credentials at the time of connection, and these credentials are not saved or managed by CyberArk. Secure Connect can be used with any connection component that supports PSM, such as RDP, SSH, WinSCP, etc1. * B. Session Recording. This is true, because Secure Connect sessions are recorded by PSM and stored in the Vault, just like regular PSM sessions. The recorded sessions can be viewed and audited by authorized users through the PVWA or the PSM web interface2. * C. Real-time live session monitoring. This is true, because Secure Connect sessions can be monitored in real-time by authorized users through the PSM web interface. The PSM web interface allows users to view the live session screen, send messages to the session user, pause or terminate the session, and take * control of the session if needed3. The following feature is not provided by Secure Connect: * D. PSM connections from a terminal without the need to login to the PVWA. This is false, because Secure Connect requires users to login to the PVWA and initiate the connection from there. The PVWA provides the URL for the Secure Connect session, which contains the target system address and the connection component ID. The user then needs to copy and paste the URL into a browser or a remote connection manager to launch the session1. References: * 1: Secure Connect * 2: Recorded Sessions * 3: PSM Web Interface  NEW QUESTIONS: 49 Which report could show all accounts that are past their expiration dates? A. Privileged Account Compliance Status report B. Activity log C. Privileged Account Inventory report D. Application Inventory report  Answer: A Explanation The Privileged Account Compliance Status report shows the compliance status of all privileged accounts in the Vault, based on the expiration date and password change policy. This report can help identify accounts that are past their expiration dates and need to be updated or removed. References: * [Defender PAM Sample Items Study Guide], page 18, question 90 * [CyberArk Privileged Access Security Documentation], version 12.3, Reports Guide, page 27, Privileged Account Compliance Status report",
    "answer": [
      "A",
      "B",
      "C"
    ]
  },
  {
    "number": "50",
    "question": "One can create exceptions to the Master Policy based on ____________________.",
    "options": [
      {
        "value": "A",
        "text": "Safes"
      },
      {
        "value": "B",
        "text": "Platforms"
      },
      {
        "value": "C",
        "text": "Policies"
      },
      {
        "value": "D",
        "text": "Accounts"
      }
    ],
    "explanation": "The Master Policy is a set of rules that apply to all accounts in the Vault. However, one can create exceptions to the Master Policy based on platforms, which are logical groupings of accounts that share common characteristics, such as operating system, device type, or application. By creating platform-specific policies, one can override the Master Policy settings for certain accounts and customize the security and management options for different platforms. References: * Defender PAM Sample Items Study Guide, page 9 * CyberArk Core Privileged Access Security Documentation, Master Policy Overview and PlatformSpecific Policies ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "51",
    "question": "Which is the primary purpose of exclusive accounts?",
    "options": [
      {
        "value": "A",
        "text": "Reduced risk of credential theft"
      },
      {
        "value": "B",
        "text": "More frequent password changes"
      },
      {
        "value": "C",
        "text": "Non-repudiation (individual accountability)"
      },
      {
        "value": "D",
        "text": "To force a 'collusion to commit' fraud ensuring no single actor may use a password without authorization"
      }
    ],
    "explanation": "According to the web search results, exclusive accounts are a feature of CyberArk Defender PAM that enables organizations to permit users to check out a 'one-time' password and lock it so that no other users can retrieve it at the same time1. After the user has used the password, the user checks the password back into the Vault. This ensures exclusive usage of the privileged account, enabling full control and tracking for the password. The duration of the check-out period can be configured in the platform settings for each account1. The primary purpose of exclusive accounts is to prevent a single user from accessing a sensitive account without authorization, which could lead to fraud or misuse of privileges. By requiring a check-out and check-in process, exclusive accounts ensure that there is a 'collusion to commit' fraud, meaning that at least two users are involved in the malicious activity and are accountable for it. One user must check out the password and use it, while another user must approve the check-in and verify the password change. This way, exclusive accounts add an additional measure of protection and accountability for accessing sensitive accounts.",
    "answer": [
      "D"
    ]
  },
  {
    "number": "52",
    "question": "Which report shows the accounts that are accessible to each user?",
    "options": [
      {
        "value": "A",
        "text": "Applications Inventory report"
      },
      {
        "value": "B",
        "text": "Entitlement report"
      },
      {
        "value": "C",
        "text": "Privileged Accounts Compliance Status report"
      },
      {
        "value": "D",
        "text": "Activity report"
      }
    ],
    "explanation": "",
    "answer": [
      "B"
    ]
  },
  {
    "number": "53",
    "question": "Which of the following Privileged Session Management solutions provide a detailed audit log of session activities?",
    "options": [
      {
        "value": "A",
        "text": "PSM (i.e., launching connections by clicking on the \"Connect\" button in the PVWA)"
      },
      {
        "value": "B",
        "text": "PSM for Windows (previously known as RDP Proxy)"
      },
      {
        "value": "C",
        "text": "PSM for SSH (previously known as PSM SSH Proxy)"
      },
      {
        "value": "D",
        "text": "All of the above"
      }
    ],
    "explanation": "All of the Privileged Session Management solutions provide a detailed audit log of session activities. PSM, PSM for Windows, and PSM for SSH enable organizations to secure, control and monitor privileged access to network devices by using Vaulting technology to manage privileged accounts and create detailed session audits and video recordings of all IT administrator privileged sessions on remote machines1. PSM also provides additional audit features such as SQL Command Level Audit, Windows Events Audit, and Universal Keystrokes Audit1. PSM for Web captures a detailed transcript of cloud application user activity to enable a security manager or auditor the ability to monitor sessions for suspicious or restricted operations2. References : * Monitor Privileged Sessions - CyberArk * Privileged Session Manager for Web - CyberArk",
    "answer": [
      "D"
    ]
  },
  {
    "number": "54",
    "question": "Customers who have the 'Access Safe without confirmation' safe permission on a safe where accounts are configured for Dual control, still need to request approval to use the account.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "Customers who have the 'Access Safe without confirmation' safe permission on a safe where accounts are configured for Dual control, do not need to request approval to use the account. The 'Access Safe without confirmation' safe permission allows users to access accounts without confirmation from authorized users, even if the Master Policy or an exception enforces Dual Control1. This means that users who have this permission can bypass the workflow process and access the account password or connect to the target system immediately. This permission can be granted to users or groups on a safe level by the safe owner or another user with the Manage Safe authorization2. References: * 1: Dual Control, Advanced Settings subsection * 2: CyberArk Privileged Access Security Implementation Guide, Chapter 3: Managing Safes, Section: Safe Authorizations, Table 2-1: Safe Authorizations",
    "answer": [
      "B"
    ]
  },
  {
    "number": "55",
    "question": "CyberArk recommends implementing object level access control on all Safes.",
    "options": [
      {
        "value": "A",
        "text": "True"
      },
      {
        "value": "B",
        "text": "False"
      }
    ],
    "explanation": "CyberArk does not recommend implementing object level access control on all Safes. According to the CyberArk documentation1, enabling object level access control impacts Vault performance.  Therefore, it should be used only when necessary and with caution. Object level access control is useful when you need to give granular permissions to specific passwords or files in a Safe, regardless of the Safe level member authorizations. For example, you can use it to grant access to an external vendor or technician for a specific password only, without exposing any other passwords or files in the Safe. However, if you do not need this level of granularity, you can use the regular Safe member authorizations to control user access to the Safe and its contents. ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "56",
    "question": "Which service should NOT be running on the DR Vault when the primary Production Vault is up?",
    "options": [
      {
        "value": "A",
        "text": "PrivateArk Database"
      },
      {
        "value": "B",
        "text": "PrivateArk Server"
      },
      {
        "value": "C",
        "text": "CyberArk Vault Disaster Recovery (DR) service"
      },
      {
        "value": "D",
        "text": "CyberArk Logical Container"
      }
    ],
    "explanation": "The user that is automatically added to all Safes and cannot be removed is the Master user. The Master user is a predefined user that is created during the Vault installation and has full permissions on all Safes and accounts. The Master user is the only user that can perform certain tasks, such as creating other predefined users, managing the Vault configuration, and restoring the Vault from a backup. The Master user cannot be deleted or modified by any other user, and is always a member of every Safe12. References: * Predefined users and groups - CyberArk, section \"Master\" * Safes and Safe members - CyberArk, section \"Safe members overview\" ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "57",
    "question": "A password compliance audit found: 1) One-time password access of 20 domain accounts that are members of Domain Admins group in Active Directory are not being enforced. 2) All the sessions of connecting to domain controllers are not being recorded by CyberArk PSM. What should you do to address these findings?",
    "options": [
      {
        "value": "A",
        "text": "Edit the Master Policy and add two policy exceptions: enable \"Enforce one-time password access\", enable \"Record and save session activity\"."
      },
      {
        "value": "B",
        "text": "Edit safe properties and add two policy exceptions: enable \"Enforce one-time password access\", enable \"Record and save session activity\"."
      },
      {
        "value": "C",
        "text": "Edit CPM Settings and add two policy exceptions: enable \"Enforce one-time password access\", enable \"Record and save session activity\"."
      },
      {
        "value": "D",
        "text": "Contact the Windows Administrators and request them to add two policy exceptions at Active Directory Level: enable \"Enforce one-time password access\", enable \"Record and save session activity\"."
      }
    ],
    "explanation": "To address the findings of the password compliance audit, you should edit the Master Policy in CyberArk Privileged Access Manager. The Master Policy is where you can enforce one-time password access and record session activity. One-time password access ensures that each password is used only once and then changed, which is a security measure to prevent unauthorized reuse of passwords1. Recording session activity is a feature of the Privileged Session Manager (PSM) that allows all activities during a session to be recorded for auditing purposes2. By enabling these settings in the Master Policy, you ensure that the domain accounts have one-time password access enforced and that all sessions connecting to domain controllers are recorded by CyberArk PSM. References: * CyberArk Docs: One-time passwords and exclusive accounts1 ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "58",
    "question": "According to CyberArk, which issues most commonly cause installed components to display as disconnected in the System Health Dashboard? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "network instabilities/outages"
      },
      {
        "value": "B",
        "text": "vault license expiry"
      },
      {
        "value": "C",
        "text": "credential de-sync"
      },
      {
        "value": "D",
        "text": "browser compatibility issues"
      },
      {
        "value": "E",
        "text": "installed location file corruption"
      }
    ],
    "explanation": "The System Health Dashboard in CyberArk provides a visual representation of the health status of different CyberArk components. When components are displayed as disconnected, the most common issues are network instabilities/outages and credential de-sync. Network issues can disrupt the connectivity between components and the Vault, while credential de-sync indicates that a component is no longer able to authenticate to the Vault due to synchronization problems with the credentials12. References: * CyberArk Docs: Monitor system health1 * CyberArk Docs: System Health Dashboard details ",
    "answer": [
      "A",
      "C"
    ]
  },
  {
    "number": "59",
    "question": "A new HTML5 Gateway has been deployed in your organization. Where do you configure the PSM to use the HTML5 Gateway? ",
    "options": [
      {
        "value": "A",
        "text": "Administration > Options > Privileged Session Management > Configured PSM Servers > Connection Details > Add PSM Gateway"
      },
      {
        "value": "B",
        "text": "Administration > Options > Privileged Session Management > Add Configured PSM Gateway Servers"
      },
      {
        "value": "C",
        "text": "Administration > Options > Privileged Session Management > Configured PSM Servers > Add PSM Gateway"
      },
      {
        "value": "D",
        "text": "Administration > Options > Privileged Session Management > Configured PSM Servers > Connection Details"
      }
    ],
    "explanation": "After deploying a new HTML5 Gateway in your organization, you configure the PSM to use the HTML5 Gateway by navigating to the Administration section in the PVWA. From there, you go to Options, then Privileged Session Management, and under Configured PSM Servers, you will find the option to Add PSM Gateway1. This is where you can specify the details of the newly deployed HTML5 Gateway to ensure that the PSM can utilize it for secure remote access to target machines through an HTML5-based session. References: * CyberArk's official documentation provides a step-by-step guide on how to install and configure the PSM HTML5 Gateway, including the process of adding the gateway to the PSM configuration1. * For more detailed instructions and best practices on configuring the PSM with an HTML5 Gateway, refer to the CyberArk Defender PAM course materials and study guides ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "60",
    "question": "Which change could CyberArk make to the REST API that could cause existing scripts to fail?",
    "options": [
      {
        "value": "A",
        "text": "adding optional parameters in the request"
      },
      {
        "value": "B",
        "text": "adding additional REST methods"
      },
      {
        "value": "C",
        "text": "removing parameters"
      },
      {
        "value": "D",
        "text": "returning additional values in the response"
      }
    ],
    "explanation": "Changes to the REST API that could cause existing scripts to fail include removing parameters. When parameters are removed from an API, scripts that rely on those parameters being present may no longer function correctly because they expect certain data to be available. This can lead to errors or unexpected behavior in the scripts that use the API1. References: * CyberArk Docs: REST APIs1  NEW QUESTIONS: 61 What are the mandatory fields when onboarding from Pending Accounts? (Choose two.) A. Address B. Safe C. Account Description D. Platform E. CPM  Answer: B,D Explanation When onboarding accounts from the Pending Accounts list, the mandatory fields that must be specified are the Safe where the account will be stored and the Platform that the account will be associated with. The Safe is crucial as it determines the secure location within the CyberArk Vault where the account's credentials will be kept. The Platform is essential because it defines the set of policies and behaviors that will be applied to the account, such as password rotation and session monitoring12. References: * CyberArk Docs - Pending accounts1 * CyberArk Docs - Onboarding rules",
    "answer": [
      "C"
    ]
  },
  {
    "number": "62",
    "question": "Platform settings are applied to _________.",
    "options": [
      {
        "value": "A",
        "text": "The entire vault."
      },
      {
        "value": "B",
        "text": "Network Areas"
      },
      {
        "value": "C",
        "text": "Safes"
      },
      {
        "value": "D",
        "text": "Individual Accounts"
      }
    ],
    "explanation": "Platform settings are applied to individual accounts. A platform is a set of parameters that defines how the Vault manages the passwords of accounts that belong to a certain operating system or application. Each account in the Vault is attached to a platform that determines how the account password is changed, verified, reconciled, and accessed. Platform settings can be customized to meet the specific requirements of each account type. For example, you can define the password complexity, rotation frequency, verification method, and access policy for each platform. References: [Defender PAM Sample Items Study Guide], page 15; [CyberArk Privileged Access Security Documentation], Platforms Overview.",
    "answer": [
      "D"
    ]
  },
  {
    "number": "65",
    "question": "To manage automated onboarding rules, a CyberArk user must be a member of which group?",
    "options": [
      {
        "value": "A",
        "text": "Vault Admins"
      },
      {
        "value": "B",
        "text": "CPM User"
      },
      {
        "value": "C",
        "text": "Auditors"
      },
      {
        "value": "D",
        "text": "Administrators"
      }
    ],
    "explanation": "To manage automated onboarding rules in CyberArk, a user must be a member of the Vault Admins group. This group has the necessary permissions to create and manage predefined rules that automatically onboard newly discovered accounts, which helps minimize the time it takes to onboard and securely manage accounts, reduces the time spent on reviewing pending accounts, and prevents human errors that may occur during manual onboarding1. References: * CyberArk's official documentation on onboarding rules provides detailed information on the groups required to manage these rules, including the Vault Admins group1. ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "66",
    "question": "It is possible to restrict the time of day, or day of week that a [b]reconcile[/b] process can occur",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "It is possible to restrict the time of day, or day of week that a reconcile process can occur by using the Reconcile Safe option in the Platform Management section of the PrivateArk Client. This option allows the administrator to define the reconcile schedule for each platform, which specifies when the  reconcile process can run and how often it should be performed. The reconcile schedule can be set to run daily, weekly, monthly, or on specific days and times. By restricting the reconcile process, the administrator can reduce the risk of unauthorized access to the accounts and improve the performance of the system. References: * [Defender PAM Course], Module 5: Reconcile and Rotate, Lesson 1: Reconcile and Rotate Overview, Slide 9: Reconcile Safe * [Defender PAM Study Guide], Section 5.1: Reconcile and Rotate Overview, Page 24: Reconcile Safe * [CyberArk Documentation], Privileged Access Security Implementation Guide, Chapter 5: Configure the Vault, Section 5.4: Configure Platforms, Subsection 5.4.2: Reconcile Safe",
    "answer": [
      "A"
    ]
  },
  {
    "number": "67",
    "question": "Due to corporate storage constraints, you have been asked to disable session monitoring and recording for 500 testing accounts used for your lab environment. How do you accomplish this?",
    "options": [
      {
        "value": "A",
        "text": "Master Policy>select Session Management>add Exceptions to the platform(s)>disable Session Monitoring and Recording policies"
      },
      {
        "value": "B",
        "text": "Administration>Platform Management>select the platform(s)>disable Session Monitoring and Recording Most Voted"
      },
      {
        "value": "C",
        "text": "Polices>Access Control (Safes)>select the safe(s)>disable Session Monitoring and Recording policies"
      },
      {
        "value": "D",
        "text": "Administration>Configuration Options>Options>select Privilege Session Management>disable Session Monitoring and Recording policies"
      }
    ],
    "explanation": "To disable session monitoring and recording for a large number of accounts due to storage constraints, you would navigate to the Administration section of the CyberArk Privileged Access Security (PAS) solution, specifically to the Configuration Options. From there, you would select the Privilege Session Management (PSM) options and disable the Session Monitoring and Recording policies. This action would apply the changes to the specified accounts, thus disabling the session monitoring and recording features for them1. References: The answer is based on general knowledge of CyberArk PAS and best practices for managing session policies within the system. For specific steps and detailed procedures, please refer to the official CyberArk Defender PAM course materials and documentation",
    "answer": [
      "D"
    ]
  },
  {
    "number": "68",
    "question": "Which statement about the Master Policy best describes the differences between one-time password and exclusive access functionality?",
    "options": [
      {
        "value": "A",
        "text": "Exclusive access means that only a specific group of users may use the account. After an account on a one-time password platform is used, the account is deleted from the safe automatically."
      },
      {
        "value": "B",
        "text": "Exclusive access locks the account indefinitely. One-time password can be used replace invalid account passwords."
      },
      {
        "value": "C",
        "text": "Exclusive access is enabled by default in the Master Policy. One-time password should only be enabled for emergencies."
      },
      {
        "value": "D",
        "text": "Exclusive access allows only one person to check-out an account at a time. One-time password schedules an account for a password change after the MinValidityPeriod period expires."
      }
    ],
    "explanation": "The Master Policy in CyberArk defines the behavior of one-time passwords and exclusive accessExclusive access ensures that only one user can check out an account at any given time, effectively locking the account during its use to prevent simultaneous access1. On the other hand, one-time password functionality is designed to change the account's password after it is used, based on a timer set by the MinValidityPeriod parameter in the policy file. This means that once the password is checked out and the timer expires, the Central Policy Manager (CPM) will change the password2. These settings are often used together to maintain accountability and security for the usage of shared privileged accounts. References: * CyberArk Docs: One-time passwords and exclusive accounts1 * CyberArk Knowledge Article: CPM: What is the difference between \"One Time\" and \"Exclusive\" passwords?2",
    "answer": [
      "D"
    ]
  },
  {
    "number": "69",
    "question": "You are onboarding an account that is not supported out of the box. What should you do first to obtain a platform to import?",
    "options": [
      {
        "value": "A",
        "text": "Create a service ticket in the customer portal explaining the requirements of the custom platform."
      },
      {
        "value": "B",
        "text": "Search common community portals like stackoverflow, reddit, github for an existing platform."
      },
      {
        "value": "C",
        "text": "From the platforms page, uncheck the \"Hide non-supported platforms\" checkbox and see if a platform meeting your needs appears."
      },
      {
        "value": "D",
        "text": "Visit the CyberArk marketplace and search for a platform that meets your needs."
      }
    ],
    "explanation": "The CyberArk marketplace is a platform that simplifies delivery of privileged access security solutions, such as CyberArk Privileged Account Security Solution. It features the industry's broadest and deepest portfolio of technology integrations, including platforms for various types of accounts. Customers can find and deploy integrations with CyberArk Marketplace in as little as four clicks. If there is no platform that meets the customer's needs, they can request a custom platform from CyberArk or create their own using the Platform Development Kit (PDK). References: CyberArk Marketplace, Platform Development Kit",
    "answer": [
      "D"
    ]
  },
  {
    "number": "70",
    "question": "If PTA is integrated with a supported SIEM solution, which detection becomes available?",
    "options": [
      {
        "value": "A",
        "text": "unmanaged privileged account"
      },
      {
        "value": "B",
        "text": "privileged access to the Vault during irregular days"
      },
      {
        "value": "C",
        "text": "riskySPN"
      },
      {
        "value": "D",
        "text": "exposed credentials"
      }
    ],
    "explanation": "When Privileged Threat Analytics (PTA) is integrated with a supported Security Information and Event Management (SIEM) solution, the detection of exposed credentials becomes available. This integration allows PTA to detect when a user is connected to a machine with a privileged account without first retrieving the credential from the CyberArk Digital Vault. In such cases, PTA can prompt an immediate credential rotation and send an alert to the SIEM, indicating a suspected credential theft1. References: * CyberArk Docs - SIEM Integration2 * CyberArk Blog - Integrate CyberArk with a SIEM Solution1 ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "71",
    "question": "Assuming a safe has been configured to be accessible during certain hours of the day, a Vault Admin may still access that safe outside of those hours.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "A Vault Admin may still access a safe outside of the hours that it has been configured to be accessible, as long as he has the Bypass Safe Time Restrictions authorization on the Vault. The Bypass Safe Time Restrictions authorization enables a user to access any safe in the Vault, regardless of the time restrictions that are defined for that safe. This authorization is useful for emergency situations or maintenance tasks that require access to safes outside of the normal working hours. By default, the Vault Admins group has this authorization, as well as other administrative authorizations on the Vault1. References: * 1: Vault Member Authorizations ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "72",
    "question": "You have associated a logon account to one your UNIX cool accounts in the vault. When attempting to [b]change [/b] the root account's password the CPM will.....",
    "options": [
      {
        "value": "A",
        "text": "Log in to the system as root, then change root's password"
      },
      {
        "value": "B",
        "text": "Log in to the system as the logon account, then change roofs password"
      },
      {
        "value": "C",
        "text": "Log in to the system as the logon account, run the su command to log in as root, and then change root's password."
      },
      {
        "value": "D",
        "text": "None of these"
      }
    ],
    "explanation": "When attempting to change the root account's password, the CPM will log in to the system as the logon account, run the su command to log in as root, and then change root's password. This is because the logon account is used to initiate sessions to machines that do not permit direct logon, such as Unix systems that restrict root access. When a logon account is associated with a privileged account, it will be used to log onto the remote machine and then elevate itself to the role of the privileged user. As different types of machines might have different logon prompts or elevation commands, the CPM can use the AutoLogonSequenceWithLogonAccount parameter to define the logon process and the elevation to the privileged account. This parameter contains regular expression prompts and responses that define the logon process and subsequent activities. The regular expressions can include dynamic values that the CPM reads from the account properties, user parameters, or client-specific parameters1. For example, the following is a possible AutoLogonSequenceWithLogonAccount parameter for a Unix platform:  This parameter instructs the CPM to log in to the system as the logon account, enter the logon password, run the su - command to switch to the root user, enter the logon password again, run the change command to change the root password, exit the root session, and exit the logon session1. The other options are not correct, as follows: * A. Log in to the system as root, then change root's password. This option is not possible, because the root account cannot be used for direct logon. The logon account is associated with the root account to enable the CPM to access the system and change the password1. * B. Log in to the system as the logon account, then change root's password. This option is not effective, because the logon account does not have the permission to change the root's password. The logon account needs to elevate itself to the root user by using the su command before changing the password1. * D. None of these. This option is not valid, because there is a correct answer among the choices. References: * 1: Logon Accounts for SSH and Telnet Connections  NEW QUESTIONS: 73 Ad-Hoc Access (formerly Secure Connect) provides the following features. Choose all that apply. A. PSM connections to target devices that are not managed by CyberArk. B. Session Recording. C. Real-time live session monitoring. D. PSM connections from a terminal without the need to login to the PVWA.  Answer: A,B,C Explanation Ad-Hoc Access (formerly Secure Connect) is a feature that allows users to connect to target devices that are not managed by CyberArk through the PSM. Users can specify the address, username, and password of the target device, and select a client to launch the connection. Ad-Hoc Access sessions benefit from the standard PSM features, such as session recording, detailed auditing, and real-time live session monitoring. However, Ad-Hoc Access does not allow users to connect from a terminal without logging in to the PVWA, as this would bypass the authentication and authorization mechanisms of CyberArk. References: * Configure ad hoc connections * Ad Hoc Connections * Privileged Remote Access Management - PAM Remote Access",
    "answer": [
      "C"
    ]
  },
  {
    "number": "74",
    "question": "You created a new platform by duplicating the out-of-box Linux through the SSH platform. Without any change, which Text Recorder Type(s) will the new platform support? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "SSH Text Recorder"
      },
      {
        "value": "B",
        "text": "Universal Keystrokes Text Recorder"
      },
      {
        "value": "C",
        "text": "Events Text Recorder"
      },
      {
        "value": "D",
        "text": "SQL Text Recorder"
      },
      {
        "value": "E",
        "text": "Telnet Commands Text Recorder"
      }
    ],
    "explanation": "When a new platform is created by duplicating the out-of-the-box Linux through the SSH platform, it will support the SSH Text Recorder and the Universal Keystrokes Text Recorder by default. The SSH Text Recorder is designed to record all the keystrokes that are typed during privileged sessions on SSH connections1. The Universal Keystrokes Text Recorder can record all the keystrokes that are typed during privileged sessions on all supported connections1. These text recorders are automatically enabled at the Master Policy level and can be customized at the platform level1. References: * CyberArk Docs: Recordings and Audits  NEW QUESTIONS: 75 What is the primary purpose of Dual Control? A. Reduced risk of credential theft B. More frequent password changes C. Non-repudiation (individual accountability) D. To force a 'collusion to commit' fraud ensuring no single actor may use a password without authorization.  Answer: D Explanation Dual control is a feature of CyberArk Defender PAM that enables authorized Safe owners to either grant or deny requests to access accounts. This feature adds an additional measure of protection, in that it enables you to see who wants to access the information in the Safe, when, and for what purpose. The Master Policy enables organizations to ensure that passwords can only be retrieved after permission or 'confirmation' has been granted from an authorized Safe Owner (s). This is known as Dual Control. The primary purpose of dual control is to prevent a single user from accessing a sensitive account without authorization, which could lead to fraud or misuse of privileges. By requiring confirmation from another authorized user, dual control ensures that there is a 'collusion to commit' fraud, meaning that at least two users are involved in the malicious activity and are accountable for it. References: * Dual Control - CyberArk * Dual Control - CyberArk * Dual control in V10 Interface - docs.cyberark.com ",
    "answer": [
      "A",
      "B"
    ]
  },
  {
    "number": "76",
    "question": "Which accounts can be selected for use in the Windows discovery process? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "an account stored in the Vault"
      },
      {
        "value": "B",
        "text": "an account specified by the user"
      },
      {
        "value": "C",
        "text": "the Vault Administrator"
      },
      {
        "value": "D",
        "text": "any user with Auditor membership"
      },
      {
        "value": "E",
        "text": "the PasswordManager user"
      }
    ],
    "explanation": "During the Windows discovery process in CyberArk Defender PAM, accounts that can be selected for use include an account that is already stored in the Vault and an account that is specified by the user. The discovery process scans predefined machines for new and modified accounts and their dependencies. After the scan, accounts that should be onboarded into the Vault for secure and  automatic management are identified12. References: The information provided is based on general knowledge of CyberArk PAM best practices and the account discovery process as outlined in CyberArk's official documentation1",
    "answer": [
      "A",
      "B"
    ]
  },
  {
    "number": "77",
    "question": "Where can a user with the appropriate permissions generate a report? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "PVWA > Reports"
      },
      {
        "value": "B",
        "text": "PrivateArk Client"
      },
      {
        "value": "C",
        "text": "Cluster Vault Manager"
      },
      {
        "value": "D",
        "text": "PrivateArk Server Monitor"
      },
      {
        "value": "E",
        "text": "PARClient"
      }
    ],
    "explanation": "A user with the appropriate permissions can generate a report in the PVWA (Privileged Vault Web Access) under the Reports section1. Users who belong to the group specified in the ManageReportsGroup parameter in the Reports section of the Web Access Options in the System Configuration page are able to generate reports in the PVWA. By default, this group is the PVWAMonitor group1. Additionally, reports can be generated using the PrivateArk Client, which is a desktop application that provides a direct interface to manage the CyberArk Vault and its contents, including the generation of reports2. References: * CyberArk Docs - Reports in PVWA1 * CyberArk Docs - Generate the Report2 ",
    "answer": [
      "A",
      "B"
    ]
  },
  {
    "number": "78",
    "question": "To enable the Automatic response \"Add to Pending\" within PTA when unmanaged credentials are found, what are the minimum permissions required by PTAUser for the PasswordManager_pending safe?",
    "options": [
      {
        "value": "A",
        "text": "List Accounts, View Safe members, Add accounts (includes update properties), Update Account content, Update Account properties"
      },
      {
        "value": "B",
        "text": "List Accounts, Add accounts (includes update properties), Delete Accounts, Manage Safe"
      },
      {
        "value": "C",
        "text": "Add accounts (includes update properties), Update Account content, Update Account properties, View Audit"
      },
      {
        "value": "D",
        "text": "View Accounts, Update Account content, Update Account properties, Access Safe without confirmation, Manage Safe, View Audit"
      }
    ],
    "explanation": "To enable the automatic response \"Add to Pending\" within PTA when unmanaged credentials are found, the PTAUser needs to have the minimum permissions for the PasswordManager_pending safe as follows: * List Accounts: This permission allows the PTAUser to view the accounts in the safe and their properties. * View Safe members: This permission allows the PTAUser to view the members of the safe and their authorizations. * Add accounts (includes update properties): This permission allows the PTAUser to add new accounts to the safe and update their properties, such as name, address, platform, and policy. * Update Account content: This permission allows the PTAUser to update the password of the accounts in the safe. * Update Account properties: This permission allows the PTAUser to update the properties of the existing accounts in the safe, such as name, address, platform, and policy. These permissions are required for the PTAUser to be able to detect unmanaged privileged accounts and add them to the pending accounts queue in the PasswordManager_pending safe. The PTAUser also needs to have the same permissions for the PasswordManager_reconcile safe to enable the automatic response \"Reconcile credentials\" for suspicious password change events. References: Configure PTA Remediations, Safe Member Authorizations",
    "answer": [
      "A"
    ]
  },
  {
    "number": "80",
    "question": "Which master policy settings ensure non-repudiation?",
    "options": [
      {
        "value": "A",
        "text": "Require password verification every X days and enforce one-time password access."
      },
      {
        "value": "B",
        "text": "Enforce check-in/check-out exclusive access and enforce one-time password access."
      },
      {
        "value": "C",
        "text": "Allow EPV transparent connections ('Click to connect') and enforce check-in/check-out exclusive access."
      },
      {
        "value": "D",
        "text": "Allow EPV transparent connections ('Click to connect') and enforce one-time password access."
      }
    ],
    "explanation": "Non-repudiation in the context of CyberArk Master Policy settings refers to the assurance that a user cannot deny the validity of their actions. The settings that ensure non-repudiation are those that enforce accountability and traceability of actions. Enforcing check-in/check-out exclusive access ensures that only one user can access an account at a time, and their actions can be traced back to themEnforcing one-time password access means that passwords are used only once and then changed, which prevents the reuse of credentials and ties actions to specific instances of access12. References: * CyberArk Docs: Master Policy Rules2 * CyberArk Docs: The Master Policy1 ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "81",
    "question": "What is required to manage loosely connected devices?",
    "options": [
      {
        "value": "A",
        "text": "PSM for SSH"
      },
      {
        "value": "B",
        "text": "EPM"
      },
      {
        "value": "C",
        "text": "PSM"
      },
      {
        "value": "D",
        "text": "PTA"
      }
    ],
    "explanation": "To manage loosely connected devices, which are not always connected to the network, CyberArk uses the Endpoint Privilege Manager (EPM). EPM is capable of rotating credentials of accounts on Windows and macOS devices that are loosely connected to the enterprise network. It operates over the internet and can communicate with the corporate PVWA to retrieve the new password and change it on the device1. References: The information provided is based on general knowledge of CyberArk PAM best practices and the management of loosely connected devices as outlined in CyberArk's official documentation1.  NEW QUESTIONS: 82 Match each automatic remediation to the correct PTA security event.  Answer:  Explanation * Add To Pending: Unmanaged privileged account * Rotate Credentials: Suspected credential theft * Reconcile Credentials: Suspicious password change Comprehensive Explanation: In CyberArk's Privileged Threat Analytics (PTA), automatic remediations are actions that can be configured to respond to specific security events. For the event of an unmanaged privileged account, the remediation \"Add To Pending\" is used to add the account to the pending accounts queue. When there is a suspected credential theft, \"Rotate Credentials\" is the remediation that initiates a password change. Lastly, for a suspicious password change event, \"Reconcile Credentials\" is the remediation that ensures the credentials are correct and valid1. References: * CyberArk Docs: Configure security events",
    "answer": [
      "B"
    ]
  },
  {
    "number": "83",
    "question": "Where can you check that the LDAP binding is using TCP/636?",
    "options": [
      {
        "value": "A",
        "text": "in Active Directory under \"Users OU\" => \"User Properties\" => \"External Bindings\" => \"Port\""
      },
      {
        "value": "B",
        "text": "in PVWA, under \"LDAP Integration\" => \"LDAP\" => \"Directories\" => \"\" => \"Hosts\" => \"Host\""
      },
      {
        "value": "C",
        "text": "in PrivateArk Client, under \"Tools\" => \"Administrative Tools\" => \"Directory Mapping\" => \"\""
      },
      {
        "value": "D",
        "text": "From the PVWA, connect to the domain controller using Test-NetConnection on Port 636."
      }
    ],
    "explanation": "To check that the LDAP binding is using TCP/636, you can use the Test-NetConnection cmdlet from the PVWA to connect to the domain controller on Port 636. This method allows you to verify that the LDAP service is listening on the secure port and that the connection can be established using SSL/TLS, which is typically associated with port 6361. References: * CyberArk Docs - LDAP Integration2 * CyberArk Knowledge Article - How to test outgoing LDAP external directory connectivity to the vault",
    "answer": [
      "D"
    ]
  },
  {
    "number": "84",
    "question": "In the Private Ark client under the Tools menu > Administrative Tools > Users and Groups, which option do you use to update users' Vault group memberships?",
    "options": [
      {
        "value": "A",
        "text": "Update > General tab"
      },
      {
        "value": "B",
        "text": "Update > Authorizations tab"
      },
      {
        "value": "C",
        "text": "Update > Member Of tab"
      },
      {
        "value": "D",
        "text": "Update > Group tab"
      }
    ],
    "explanation": "In the PrivateArk client, to update users' Vault group memberships, you use the Member Of tab. After logging in as an administrative user and navigating to the Users and Groups window, you select a user and click Update. In the Member Of tab, you can manage the user's group memberships by adding or removing them from groups within the Vault1. References: * CyberArk Docs - Manage users in PrivateArk client1",
    "answer": [
      "C"
    ]
  },
  {
    "number": "85",
    "question": "You created a new safe and need to ensure the user group cannot see the password, but can connect through the PSM. Which safe permissions must you grant to the group? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "List Accounts Most Voted"
      },
      {
        "value": "B",
        "text": "Use Accounts Most Voted"
      },
      {
        "value": "C",
        "text": "Access Safe without Confirmation"
      },
      {
        "value": "D",
        "text": "Retrieve Files"
      },
      {
        "value": "E",
        "text": "Confirm Request"
      }
    ],
    "explanation": "To ensure that a user group can connect through the Privileged Session Manager (PSM) without seeing the password, you must grant the Use Accounts and Retrieve Files permissions to the group for the safe. The Use Accounts permission allows users to initiate sessions using accounts without viewing the account details or passwords. The Retrieve Files permission enables users to retrieve files during PSM sessions without having access to the passwords1. References: * CyberArk Docs - Safe Permissions ",
    "answer": [
      "B",
      "D"
    ]
  },
  {
    "number": "86",
    "question": "Which of the following options is not set in the Master Policy?",
    "options": [
      {
        "value": "A",
        "text": "Password Expiration Time"
      },
      {
        "value": "B",
        "text": "Enabling and Disabling of the Connection Through the PSM"
      },
      {
        "value": "C",
        "text": "Password Complexity"
      },
      {
        "value": "D",
        "text": "The use of \"One-Time-Passwords\""
      }
    ],
    "explanation": "Password Complexity is not set in the Master Policy, but in the Platform Management settings for each platform. The Master Policy is a set of rules that define the security and compliance policy of privileged accounts in the organization, such as access workflows, password management, session monitoring, and auditing1. The Master Policy does not include any technical settings that determine how the system manages accounts on various platforms1. Password Complexity is a technical setting that defines the minimum requirements for the length and composition of the passwords that are generated by the CPM for the accounts associated with the platform2. Password Complexity can be configured in the Platform Management settings, which are independent of the Master Policy and can be customized according to the organization's environment and security policies1. The other options are set in the Master Policy, as follows: * A. Password Expiration Time: This is a policy rule that determines how often passwords are changed. It can be set in the Master Policy under the Password Management section1. * B. Enabling and Disabling of the Connection Through the PSM: This is a policy rule that determines whether users can connect to target systems through the PSM. It can be set in the Master Policy under the Session Management section1. * D. The use of \"One-Time-Passwords\": This is a policy rule that determines whether passwords are changed every time they are retrieved by a user. It can be set in the Master Policy under the Password Management section1. References: * 1: The Master Policy * 2: Platform Management, Password Complexity subsection",
    "answer": [
      "C"
    ]
  },
  {
    "number": "87",
    "question": "The Privileged Access Management solution provides an out-of-the-box target platform to manage SSH keys, called UNIX Via SSH Keys. How are these keys managed? ",
    "options": [
      {
        "value": "A",
        "text": "CyberArk stores Private keys in the Vault and updates Public keys on target systems."
      },
      {
        "value": "B",
        "text": "CyberArk stores Public keys in the Vault and updates Private keys on target systems."
      },
      {
        "value": "C",
        "text": "CyberArk does not store Public or Private keys and instead uses a reconcile account to create keys on demand."
      },
      {
        "value": "D",
        "text": "CyberArk stores both Private and Public keys and can update target systems with either key."
      }
    ],
    "explanation": "SSH keys are a way to authenticate to a target machine with a privileged account, and are subject to the same risks and challenges as privileged passwords. CyberArk provides an out-of-the-box target platform to manage SSH keys, called UNIX Via SSH Keys, which simplifies and automates SSH keys lifecycle management. This platform works as follows: * CyberArk stores the private keys in the Vault, where they benefit from all the security and accessibility features of the Vault, such as encryption, auditing, and backup. * CyberArk updates the public keys on the target systems, using a parent account that has access to the file that contains the public key, such as ~/.ssh/authorized_keys. CyberArk can generate new random SSH key pairs and update the public keys on the target systems according to the organizational policy, such * as after a single use, after a predefined period, or manually. * CyberArk can also verify that the private and public keys are synchronized, and reconcile them if they are not, using a reconcile account that can reset the SSH key pairs on the target systems. References: Manage SSH Keys, Use SSH Keys",
    "answer": [
      "A"
    ]
  },
  {
    "number": "88",
    "question": "Where can reconcile and/or logon accounts be linked to an account? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "account settings"
      },
      {
        "value": "B",
        "text": "platform settings"
      },
      {
        "value": "C",
        "text": "master policy"
      },
      {
        "value": "D",
        "text": "safe settings"
      },
      {
        "value": "E",
        "text": "service account settings"
      }
    ],
    "explanation": "Reconcile and logon accounts can be linked to an account within the platform settings and safe settings. The platform settings define the parameters for its linked accounts in either the Target Account or Service Account that requires them. When linked accounts are specified in the Target Account platform, they appear in the CPM pane of the Account Details page. Similarly, when they are specified in the Service Account platform, they appear in the CPM pane of the Service Account Details page1. Safe settings are also involved in the process of linking accounts, as they determine where the accounts are stored and managed within the CyberArk Vault.  References: * CyberArk Docs - Linked Accounts1 * CyberArk REST API documentation on adding Reconcile and Login Accounts to an Account",
    "answer": [
      "B",
      "D"
    ]
  },
  {
    "number": "90",
    "question": "In a default CyberArk installation, which group must a user be a member of to view the \"reports\" page in PVWA? ",
    "options": [
      {
        "value": "A",
        "text": "PVWAMonitor"
      },
      {
        "value": "B",
        "text": "ReportUsers"
      },
      {
        "value": "C",
        "text": "PVWAReports"
      },
      {
        "value": "D",
        "text": "Operators"
      }
    ],
    "explanation": "In a default CyberArk installation, to view the \"reports\" page in the PVWA (Privileged Web Access), a user must be a member of the PVWAMonitor group1. This group is specified in the ManageReportsGroup parameter in the Reports section of the Web Access Options in the System Configuration page. Being a member of this group grants the user the necessary permissions to generate and view reports within the PVWA. References: * CyberArk's official documentation on Reports in PVWA outlines the requirement for users to belong to the PVWAMonitor group to access the reports page and generate reports1. ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "91",
    "question": "Which option in the Private Ark client is used to update users' Vault group memberships?",
    "options": [
      {
        "value": "A",
        "text": "Update > General tab"
      },
      {
        "value": "B",
        "text": "Update > Authorizations tab"
      },
      {
        "value": "C",
        "text": "Update > Member Of tab"
      },
      {
        "value": "D",
        "text": "Update > Group tab"
      }
    ],
    "explanation": "In the Private Ark client, to update users' Vault group memberships, you use the Update > Member Of tab. This tab allows administrators to manage which groups a user is a member of. By adding or removing groups in this tab, you can effectively update the user's group memberships and, consequently, their access permissions within the Vault1. References: * CyberArk's official documentation on managing users in the Private Ark client, which includes instructions on how to update users' group memberships  NEW QUESTIONS: 92 Match the log file name with the CyberArk Component that generates the log.  Answer:  Explanation  References: * Log Files * [Defender PAM Sample Items Study Guide], Question 46, page 16",
    "answer": [
      "C"
    ]
  },
  {
    "number": "93",
    "question": "When a DR Vault Server becomes an active vault, it will automatically fail back to the original state once the Primary Vault comes back online.",
    "options": [
      {
        "value": "A",
        "text": "True; this is the default behavior"
      },
      {
        "value": "B",
        "text": "False; this is not possible"
      },
      {
        "value": "C",
        "text": "True, if the AllowFailback setting is set to \"yes\" in the padr.ini file"
      },
      {
        "value": "D",
        "text": "True, if the AllowFailback setting is set to \"yes\" in the dbparm.ini file"
      }
    ],
    "explanation": "When a DR Vault Server becomes an active vault, it will automatically fail back to the original state once the Primary Vault comes back online, if the AllowFailback setting is set to \"yes\" in the padr.ini file. The padr.ini file is the configuration file for the Disaster Recovery application, which enables the DR Vault to replicate data from the Primary Vault and take over its role in case of a failure. The AllowFailback setting determines whether the DR Vault will automatically switch back to the passive mode when the Primary Vault is restored. The default value of this setting is \"no\", which means that the DR Vault will remain active until a manual failback is performed1. To enable the automatic failback, the setting must be changed to \"yes\" and the padr service must be restarted1. The dbparm.ini file is not relevant to this setting, as it is the main configuration file for the Vault database2. References: * Configure the DR Vault - CyberArk, section \"AllowFailback\" * DBParm.ini - CyberArk, section \"Main parameters\"",
    "answer": [
      "C"
    ]
  },
  {
    "number": "94",
    "question": "Your organization requires all passwords be rotated every 90 days. Where can you set this regulatory requirement?",
    "options": [
      {
        "value": "A",
        "text": "Master Policy"
      },
      {
        "value": "B",
        "text": "Safe Templates"
      },
      {
        "value": "C",
        "text": "PVWAConfig.xml"
      },
      {
        "value": "D",
        "text": "Platform Configuration"
      }
    ],
    "explanation": "The platform configuration defines the password management settings for each type of account, such as the password complexity, rotation frequency, verification method, and reconciliation options. You can set the regulatory requirement for password rotation in the platform configuration by specifying the number of days in the Password Change Interval parameter. This parameter determines how often the CPM will change the passwords of the accounts that are associated with the platform. For example, if you set the Password Change Interval to 90, the CPM will change the passwords every 90 days. References: Credentials Rotation - CyberArk, How do I manage or change passwords stored in CyberArk?",
    "answer": [
      "D"
    ]
  },
  {
    "number": "95",
    "question": "What is the easiest way to duplicate an existing platform?",
    "options": [
      {
        "value": "A",
        "text": "From PrivateArk, copy/paste the appropriate Policy.ini file; then rename it."
      },
      {
        "value": "B",
        "text": "From the PVWA, navigate to the platforms page, select an existing platform that is similar to the new target account platform and then click Duplicate; name the new platform."
      },
      {
        "value": "C",
        "text": "From PrivateArk, copy/paste the appropriate settings in PVConfiguration.xml; then update the policyName variable."
      },
      {
        "value": "D",
        "text": "From the PVWA, navigate to the platforms page, select an existing platform that is similar to the new target account platform, manually update the platform settings and click \"Save as\" INSTEAD of save to duplicate and rename the platform."
      }
    ],
    "explanation": "The easiest way to duplicate an existing platform is to use the PVWA, which is the web interface that allows users to access and manage the CyberArk Defender PAM system. The PVWA has a platforms page that displays all the platforms that are available in the system, categorized by platform types. Users can duplicate an existing platform by selecting it, clicking the ellipsis button next to it, and then clicking Duplicate. This will create a copy of the platform with the same settings and properties, which can be customized according to the user's needs. Users can name the new platform and save it in the system. References: Manage platforms - CyberArk ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "96",
    "question": "Which of the Following can be configured in the Master Poky? Choose all that apply.",
    "options": [
      {
        "value": "A",
        "text": "Dual Control"
      },
      {
        "value": "B",
        "text": "One Time Passwords"
      },
      {
        "value": "C",
        "text": "Exclusive Passwords"
      },
      {
        "value": "D",
        "text": "Password Reconciliation"
      },
      {
        "value": "E",
        "text": "Ticketing Integration"
      },
      {
        "value": "F",
        "text": "Required Properties"
      },
      {
        "value": "G",
        "text": "Custom Connection Components"
      },
      {
        "value": "H",
        "text": "Password Aging Rules"
      }
    ],
    "explanation": "The Master Policy is a centralized overview of the security and compliance policy of privileged accounts in the organization. It allows the administrator to configure compliance driven rules that are defined as the baseline for the enterprise. The Master Policy includes the following main concepts1: * Basic policy rules: These rules allow the administrator to define specific aspects of privileged account management, such as privileged access workflows, password management, session monitoring and auditing. * Advanced policy rules: Some basic policy rules have related advanced settings that provide more granular control over the policy enforcement. * Exceptions: These are policy rules that differ from the overall Master Policy for a specific scope of accounts, such as accounts associated with a specific platform. The Master Policy rules are divided into four sections2: * Privileged Access Workflows: These rules define how the organization manages access to privileged  accounts, such as requiring dual control, one-time passwords, exclusive passwords, transparent connections, reason for access, etc. * Password Management: These rules determine how passwords are managed, such as requiring password change, password verification, password reconciliation, ticketing integration, required properties, custom connection components, etc. * Session Management: These rules determine whether or not privileged sessions are recorded and how they are monitored, such as requiring session isolation, session recording, session audit, etc. * Audit: This rule determines how Safe audits are retained, such as specifying the audit retention period. Based on the above information, the following options can be configured in the Master Policy: * A. Dual Control: This is a basic policy rule in the Privileged Access Workflows section that determines whether users need to get approval from authorized users before accessing a privileged account2. * B. One Time Passwords: This is a basic policy rule in the Privileged Access Workflows section that determines whether users can only use a password once before it is changed2. * C. Exclusive Passwords: This is a basic policy rule in the Privileged Access Workflows section that determines whether users need to check out a password and prevent other users from accessing it until it is checked in2. * H. Password Aging Rules: This is a basic policy rule in the Password Management section that determines how often passwords need to be changed2. The following options cannot be configured in the Master Policy: * D. Password Reconciliation: This is not a policy rule, but a process that restores the password of a privileged account to the value that is stored in the Vault, in case it is changed or out of sync3. * E. Ticketing Integration: This is not a policy rule, but a feature that enables the integration of the Vault with external ticketing systems, such as ServiceNow, Jira, etc. * F. Required Properties: This is not a policy rule, but a platform setting that determines which properties are mandatory for adding accounts to a platform. * G. Custom Connection Components: This is not a policy rule, but a platform setting that determines which connection components are used to connect to target systems, such as PVWA, PSM, PSMP, etc. References: * 1: The Master Policy * 2: Master Policy Rules * 3: Password Reconciliation * : Ticketing Integration * : Required Properties * : Custom Connection Components",
    "answer": [
      "A",
      "B",
      "C",
      "H"
    ]
  },
  {
    "number": "97",
    "question": "Which item is an option for PSM recording customization?",
    "options": [
      {
        "value": "A",
        "text": "Windows events text recorder with automatic play-back"
      },
      {
        "value": "B",
        "text": "Windows events text recorder and universal keystrokes recording simultaneously"
      },
      {
        "value": "C",
        "text": "Universal keystrokes text recorder with windows events text recorder disabled"
      },
      {
        "value": "D",
        "text": "Custom audio recording for windows events"
      }
    ],
    "explanation": "For PSM recording customization, one of the options is to use the Universal keystrokes text recorder with the Windows events text recorder disabled. This configuration allows for the recording of all keystrokes that are typed during privileged sessions on all supported connections. However, it is important to note that Universal keystroke recording and Windows events recordings cannot be configured for the same PSM-RDP connection. By default, Windows events text recording is enabled for PSM-RDP connections, so to enable universal keystrokes text recording, the Windows events text recording must first be disabled1. References: * CyberArk's official documentation on configuring recordings and audits in PSM, which includes details on how to customize text recorders and the limitations of configuring multiple recorders for the same connection1",
    "answer": [
      "C"
    ]
  },
  {
    "number": "98",
    "question": "You receive this error: \"Error in changepass to user domain\\user on domain server(\\domain.(winRc=5) Access is denied.\" Which root cause should you investigate?",
    "options": [
      {
        "value": "A",
        "text": "The account does not have sufficient permissions to change its own password."
      },
      {
        "value": "B",
        "text": "The domain controller is unreachable."
      },
      {
        "value": "C",
        "text": "The password has been changed recently and minimum password age is preventing the change."
      },
      {
        "value": "D",
        "text": "The CPM service is disabled and will need to be restarted."
      }
    ],
    "explanation": "The error message \"Error in changepass to user domain\\user on domain server(\\domain.(winRc=5) Access is denied\" suggests that the account attempting to change the password does not have the necessary permissions to do so. This could be due to several reasons, such as the account not being part of the appropriate group with password change privileges, or specific restrictions set on the account that prevent password changes. It's important to verify the account's permissions and ensure it has the ability to change its own password within the domain. References: The conclusion is based on common issues encountered in CyberArk's Privileged Access Management (PAM) when managing account passwords and the associated error codes. The CyberArk documentation and community discussions provide insights into troubleshooting such errors, where insufficient permissions are a frequent cause",
    "answer": [
      "A"
    ]
  },
  {
    "number": "99",
    "question": "When managing SSH keys, the CPM stored the Private Key",
    "options": [
      {
        "value": "A",
        "text": "In the Vault"
      },
      {
        "value": "B",
        "text": "On the target server"
      },
      {
        "value": "C",
        "text": "A & B"
      },
      {
        "value": "D",
        "text": "Nowhere because the private key can always be generated from the public key."
      }
    ],
    "explanation": "When managing SSH keys, the CPM stores the private key in the Vault. The CPM generates a new random SSH key pair and updates the public SSH key on the target server. The new private SSH key is then stored in the Digital Vault where it benefits from all the accessibility and security features of the Vault. The private SSH key is never stored on the target server, as this would expose it to unauthorized access or theft. The private SSH key cannot be generated from the public key, as this would defeat the purpose of asymmetric encryption. References: * Manage SSH Keys * SSH Key Manager * Use SSH Keys",
    "answer": [
      "A"
    ]
  },
  {
    "number": "100",
    "question": "What are the minimum permissions to add multiple accounts from a file when using PVWA bulkupload? (Choose three.)",
    "options": [
      {
        "value": "A",
        "text": "add accounts"
      },
      {
        "value": "B",
        "text": "rename accounts"
      },
      {
        "value": "C",
        "text": "update account content"
      },
      {
        "value": "D",
        "text": "update account properties"
      },
      {
        "value": "E",
        "text": "view safe members"
      },
      {
        "value": "F",
        "text": "add safes"
      }
    ],
    "explanation": "When using PVWA bulk-upload to add multiple accounts from a file, the minimum permissions required are to add accounts, update account content, and update account properties. These permissions ensure that the user has the ability to create new accounts in the Vault, modify the content of the accounts, and change their properties as necessary during the bulk-upload process1. References: * CyberArk Docs - Add multiple accounts from a file in V10 Interface ",
    "answer": [
      "A",
      "C",
      "D"
    ]
  },
  {
    "number": "101",
    "question": "If a password is changed manually on a server, bypassing the CPM, how would you configure the account so that the CPM could resume management automatically?",
    "options": [
      {
        "value": "A",
        "text": "Configure the Provider to change the password to match the Vault's Password"
      },
      {
        "value": "B",
        "text": "Associate a reconcile account and configure the platform to reconcile automatically"
      },
      {
        "value": "C",
        "text": "Associate a logon account and configure the platform to reconcile automatically"
      },
      {
        "value": "D",
        "text": "Run the correct auto detection process to rediscover the password"
      }
    ],
    "explanation": "A reconcile account is a privileged account that has the permission to reset the password of another account on the target system. By associating a reconcile account with the account that has been changed manually, the CPM can use the reconcile account to restore the password of the account to the value that is stored in the Vault, in case it is changed or out of sync. This process is called password reconciliation and it ensures that the passwords are synchronized and available for use. To configure the account so that the CPM can resume management automatically, the platform that the account belongs to must have the following parameters set1: * RCAutomaticReconcileWhenUnsynched: This parameter determines whether passwords will be reconciled automatically after the CPM detects a password on a remote machine that is not synchronized with its corresponding password in the Vault. The acceptable values are Yes or No. * RCReconcileReasons: This parameter determines the codes that represent the CPM plugin errors that will launch a reconciliation process. The acceptable values are plug-in return codes separated by a comma. * RCFromHour, RCToHour: These parameters determine the time frame in hours during which the CPM can reconcile passwords, either manually or automatically. The acceptable values are 0-23 or -1 for none. * RCExecutionDays: This parameter determines the days of the week when the CPM will reconcile passwords. The acceptable values are days of the week, separated by commas. References: * 1: Password Reconciliation",
    "answer": [
      "B"
    ]
  },
  {
    "number": "102",
    "question": "Before failing back to the production infrastructure after a DR exercise, what must you do to maintain audit history during the DR event?",
    "options": [
      {
        "value": "A",
        "text": "Ensure that the Production Instance replicates changes that occurred from the Disaster Recovery Instance."
      },
      {
        "value": "B",
        "text": "Briefly stop and start the Disaster Recovery Instance before attempting to fail components back to the Production Instance."
      },
      {
        "value": "C",
        "text": "Stop the CPM services before starting the production server."
      },
      {
        "value": "D",
        "text": "Perform an IIS Reset on all PVWA servers."
      }
    ],
    "explanation": "Before failing back to the production infrastructure after a Disaster Recovery (DR) exercise, it is crucial to ensure that the Production Instance replicates all changes that occurred from the Disaster Recovery Instance. This includes all audit history and any other changes made during the DR event. The replication process ensures that no data is lost and that the audit history is maintained consistently across both the DR and Production environments1.  References: * CyberArk Docs - Reports and Audits1 * CyberArk Docs - Vault Audit Action Codes2 * CyberArk Blog - Failover and Failback Process",
    "answer": [
      "A"
    ]
  },
  {
    "number": "103",
    "question": "You are configuring a Vault HA cluster. Which file should you check to confirm the correct drives have been assigned for the location of the Quorum and Safes data disks?",
    "options": [
      {
        "value": "A",
        "text": "ClusterVault.ini"
      },
      {
        "value": "B",
        "text": "my.ini"
      },
      {
        "value": "C",
        "text": "vault.ini"
      },
      {
        "value": "D",
        "text": "DBParm.ini"
      }
    ],
    "explanation": "When configuring a Vault High Availability (HA) cluster, the ClusterVault.ini file is the one you should check to confirm the correct drives have been assigned for the location of the Quorum and Safes data disks. This file contains the configuration settings for the cluster, including the drive assignments for the Quorum disk and the Vault data1. References: * CyberArk Community: HA Cluster Vault - How do I configure multiple Storage Drives?",
    "answer": [
      "A"
    ]
  },
  {
    "number": "104",
    "question": "In accordance with best practice, SSH access is denied for root accounts on UNIX/LINUX system. What is the BEST way to allow CPM to manage root accounts.",
    "options": [
      {
        "value": "A",
        "text": "Create a privileged account on the target server. Allow this account the ability to SSH directly from the CPM machine. Configure this account as the Reconcile account of the target server's root account."
      },
      {
        "value": "B",
        "text": "Create a non-privileged account on the target server. Allow this account the ability to SSH directly from the CPM machine. Configure this account as the Logon account of the target server's root account."
      },
      {
        "value": "C",
        "text": "Configure the Unix system to allow SSH logins."
      },
      {
        "value": "D",
        "text": "Configure the CPM to allow SSH logins."
      }
    ],
    "explanation": "https://docs.cyberark.com/Product-Doc/OnlineHelp/PAS/Latest/en/Content/PASIMP/Using-LogonAccounts-for  NEW QUESTIONS: 105 What does the Export Vault Data (EVD) utility do? A. exports data from the Vault to TXT or CSV files, or to MSSQL databases B. generates a backup file that can be used as a cold backup C. exports all passwords and imports them into another instance of CyberArk D. keeps two active vaults in sync  Answer: A Explanation The Export Vault Data (EVD) utility is used to export data from the CyberArk Vault to TXT or CSV files, or to MSSQL databases. This utility enables the creation of reports such as a list of Safes or incoming requests by exporting data from the Vault. Each report is saved in a separate file, which can then be imported into third-party applications or databases for further analysis or reporting purposes12. References: * CyberArk Docs - Export Vault Data (EVD) utility1 * CyberArk Docs - Export data to files ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "106",
    "question": "SAFE Authorizations may be granted to____________. Select all that apply.",
    "options": [
      {
        "value": "A",
        "text": "Vault Users"
      },
      {
        "value": "B",
        "text": "Vault Group"
      },
      {
        "value": "C",
        "text": "LDAP Users"
      },
      {
        "value": "D",
        "text": "LDAP Groups"
      }
    ],
    "explanation": "SAFE Authorizations may be granted to Vault Users, Vault Groups, LDAP Users, and LDAP Groups. These are the four types of users that can be defined in the Vault and assigned permissions to access Safes and manage passwords. Vault Users and Vault Groups are created and managed within the Vault, while LDAP Users and LDAP Groups are imported from an external directory service such as Active Directory. References: * Defender PAM Course, Module 4: Managing Safes, Lesson 4.2: Safe Authorizations, slide 4 * Defender PAM Sample Items Study Guide, Question 39, page 15 * CyberArk Privileged Access Security Documentation, Vault Administration Guide, Chapter 4: Managing Safes, Section: Safe Authorizations, page 4-12  NEW QUESTIONS: 107 You want to generate a license capacity report. Which tool accomplishes this? A. Password Vault Web Access B. PrivateArk Client C. DiagnoseDB Report D. RestAPI  Answer: B Explanation The license capacity report is a tool that provides information about the licensed user types and objects in the Vault. It enables users to see the maximum number of licenses for each user type or object, and the number of used licenses for each one. Only user types and objects that are limited by the license are displayed in this report. To generate a license capacity report, users need to use the PrivateArk Client, which is a graphical user interface that allows users to manage safes and their properties. Users can access the report from the Tools menu in the PrivateArk Client. References: Reporting License Usage, Manage the CyberArk License",
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ]
  },
  {
    "number": "108",
    "question": "Where can you assign a Reconcile account? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "in PVWA at the account level"
      },
      {
        "value": "B",
        "text": "in PVWA in the platform configuration"
      },
      {
        "value": "C",
        "text": "in the Master policy of the PVWA"
      },
      {
        "value": "D",
        "text": "at the Safe level"
      },
      {
        "value": "E",
        "text": "in the CPM settings"
      }
    ],
    "explanation": "A Reconcile account can be assigned in the Privileged Vault Web Access (PVWA) at both the account level and within the platform configuration. At the account level, a Reconcile account password can be defined which will override the account specified in the platform1. In the platform configuration, you can navigate to Platform Management, select the platform, edit it, and then expand Automatic Password Management to enter the values in the 'ReconcileAccountSafe' and 'ReconcileAccountName' fields, which will apply to all accounts attached to that specific platform2. References: * CyberArk Docs - Reconcile Password1 * CyberArk Community - Associate reconcile account with a specific platform",
    "answer": [
      "A",
      "B"
    ]
  },
  {
    "number": "109",
    "question": "What is the purpose of the Immediate Interval setting in a CPM policy? ",
    "options": [
      {
        "value": "A",
        "text": "To control how often the CPM looks for System Initiated CPM work."
      },
      {
        "value": "B",
        "text": "To control how often the CPM looks for User Initiated CPM work."
      },
      {
        "value": "C",
        "text": "To control how often the CPM rests between password changes."
      },
      {
        "value": "D",
        "text": "To Control the maximum amount of time the CPM will wait for a password change to complete."
      }
    ],
    "explanation": "The Immediate Interval setting in a CPM policy is used to control how often the CPM looks for User Initiated CPM work, such as manual password changes, retrievals, or requests. The Immediate Interval setting defines the frequency, in minutes, that the CPM will check the accounts that are associated with the policy and perform the actions that were initiated by the users. For example, if the Immediate Interval is set to 2, the CPM will check the accounts every 2 minutes and change, retrieve, or authorize the passwords according to the user requests. The Immediate Interval setting does not affect System Initiated CPM work, such as password changes, verifications, or reconciliations that are triggered by the policy settings, such as Expiration Period or One Time Password. These actions are controlled by the Interval setting in the CPM policy. The Immediate Interval setting also does not control how often the CPM rests between password changes or the maximum amount of time the CPM will wait for a password change to complete. These parameters are configured in the CPM.ini file, which is stored in the root folder of the <CPM username> Safe. References: * [Defender PAM eLearning Course], Module 5: Password Management, Lesson 5.1: CPM Policies, Slide 9: CPM Policy Settings * [Defender PAM Sample Items Study Guide], Question 6: CPM Policy Settings * [CyberArk Documentation Portal], CyberArk Privileged Access Security Implementation Guide, Chapter 5: Managing Passwords, Section: CPM Policy Settings, Subsection: Immediate Interval",
    "answer": [
      "B"
    ]
  },
  {
    "number": "110",
    "question": "A recently-hired colleague onboarded five new Local Accounts that are used for five standalone Windows Servers. After attempting to connect to the servers from PVWA, the colleague noticed that the \"Connect\" button was greyed out for all five new accounts. What can you do to help your colleague resolve this issue? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "Verify that the address field is populated with an IP or FQDN of each server."
      },
      {
        "value": "B",
        "text": "Verify that the correct PSM connection component appears within account platform settings."
      },
      {
        "value": "C",
        "text": "Verify that the address field is blank and that the correct PSM connection component appears within account platform settings."
      },
      {
        "value": "D",
        "text": "Notify the Windows Team that created the new accounts that the CyberArk PAM solution is not designed to manage local accounts on Windows Servers."
      },
      {
        "value": "E",
        "text": "Verify that the \"Disable automatic management for this account\" setting for each account is not enabled."
      }
    ],
    "explanation": "* Verify Server Address: Ensure that the address field is populated with the correct IP or FQDN for each server (Option A). * Check PSM Settings: Confirm that the correct PSM connection component is specified within the account platform settings (Option B). * Automatic Management: Check if the \"Disable automatic management for this account\" setting is not enabled (Option E). These steps should help in troubleshooting the connection issue in the CyberArk Privileged Access Management (PAM) solution. ",
    "answer": [
      "A",
      "B",
      "E"
    ]
  },
  {
    "number": "111",
    "question": "Which of the following PTA detections require the deployment of a Network Sensor or installing the PTA Agent on the domain controller?",
    "options": [
      {
        "value": "A",
        "text": "Suspected credential theft"
      },
      {
        "value": "B",
        "text": "Over-Pass-The-Hash"
      },
      {
        "value": "C",
        "text": "Golden Ticket"
      },
      {
        "value": "D",
        "text": "Unmanaged privileged access"
      }
    ],
    "explanation": "According to the CyberArk Defender PAM documentation1, the PTA detection that requires the deployment of a Network Sensor or installing the PTA Agent on the domain controller is Golden Ticket. A Golden Ticket is a type of attack that involves creating a forged Kerberos Ticket Granting Ticket (TGT) that grants the attacker access to any resource in the domain. The attacker needs to compromise the domain controller and steal the KRBTGT account password hash to create the Golden Ticket. The PTA Network Sensor or the PTA Agent can detect this attack by analyzing the network traffic and identifying anomalies in the Kerberos protocol, such as TGTs with abnormal lifetime, encryption type, or renewal time. The PTA Server then alerts the security team and provides details about the attack, such as the source IP, the target domain, and the ticket properties. References: * PTA Network Sensors - CyberArk",
    "answer": [
      "C"
    ]
  },
  {
    "number": "112",
    "question": "CyberArk implements license limits by controlling the number and types of users that can be provisioned in the vault.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "CyberArk does not implement license limits by controlling the number and types of users that can be provisioned in the vault. CyberArk implements license limits by controlling the number and types of users that can authenticate to the vault and use its features. The license limits are based on the user types and objects that are defined in the vault, such as Vault Users, LDAP Users, LDAP Groups, Safes, Accounts, etc. The license limits are enforced by the License Manager, which is a service that runs on the Vault server and monitors the license usage. The License Manager can send notifications and alerts when the license usage reaches certain thresholds, and can also block or allow access to the vault based on the license status1. References: * 1: Manage the CyberArk License",
    "answer": [
      "B"
    ]
  },
  {
    "number": "113",
    "question": "tsparm.ini is the main configuration file for the Vault.",
    "options": [
      {
        "value": "A",
        "text": "True"
      },
      {
        "value": "B",
        "text": "False"
      }
    ],
    "explanation": "tsparm.ini is not the main configuration file for the Vault. It is one of the several configuration files that control the initial settings and method of operation of the Server. The main configuration file for the Vault is DBParm.ini, which contains the general parameters of the database, such as the Vault name, the Vault IP address, the Vault port, the encryption algorithm, the log retention, and the debug mode. References: * Defender PAM Sample Items Study Guide, page 9, question 92 * CyberArk Privileged Access Security Implementation Guide, page 75, section \"DBParm.ini\" * CyberArk Vault Server Parameter Files, page 1, section \"TSParm.ini\"",
    "answer": [
      "B"
    ]
  },
  {
    "number": "114",
    "question": "Accounts Discovery allows secure connections to domain controllers.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "",
    "answer": [
      "B"
    ]
  },
  {
    "number": "115",
    "question": "When are external vault users and groups synchronized by default?",
    "options": [
      {
        "value": "A",
        "text": "They are synchronized once every 24 hours between 1 AM and 5 AM. Most Voted"
      },
      {
        "value": "B",
        "text": "They are synchronized once every 24 hours between 7 PM and 12 AM."
      },
      {
        "value": "C",
        "text": "They are synchronized every 2 hours."
      },
      {
        "value": "D",
        "text": "They are not synchronized according to a specific schedule."
      }
    ],
    "explanation": "By default, external vault users and groups are synchronized once every 24 hours between 1 AM and 5 AM. This synchronization schedule is determined by the AutoSyncExternalObjects parameter in the DBParm.ini file, which specifies that the Vault's external users and groups will be synchronized with the External Directory during this time frame1. References: * CyberArk Docs - Synchronize External Users and Groups in the Vault with the External Directory ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "116",
    "question": "When should vault keys be rotated?",
    "options": [
      {
        "value": "A",
        "text": "when it is copied to file systems outside the vault"
      },
      {
        "value": "B",
        "text": "annually"
      },
      {
        "value": "C",
        "text": "whenever a CyberArk user leaves the organization"
      },
      {
        "value": "D",
        "text": "when migrating to a new data center"
      }
    ],
    "explanation": "Vault keys should be rotated when there is a significant event that could potentially compromise the security of the keys, such as when migrating to a new data center. This is because the keys may be exposed to new environments and systems, and rotating them ensures that any potential exposure does not result in a security breach. Additionally, periodic rotation of encryption keys is recommended to maintain the integrity of the encryption and to adhere to best practices for security1. References: * CyberArk Docs: Credentials Rotation Policy2 * HashiCorp Developer: Key Rotation",
    "answer": [
      "D"
    ]
  },
  {
    "number": "117",
    "question": "Which report shows the accounts that are accessible to each user?",
    "options": [
      {
        "value": "A",
        "text": "Activity report"
      },
      {
        "value": "B",
        "text": "Entitlement report"
      },
      {
        "value": "C",
        "text": "Privileged Accounts Compliance Status report"
      },
      {
        "value": "D",
        "text": "Applications Inventory report"
      }
    ],
    "explanation": "The report that shows the accounts that are accessible to each user is the Entitlement report.  According to the web page in the edge browser, the Entitlement report provides information about users' entitlement rights in PAM - Self-Hosted regarding user, Safe, active platform, target machine, target account, etc. This report includes each user's effective access control and authorization level on each account that the user has access to in PAM - Self-Hosted. The Entitlement report can be generated in PVWA or PrivateArk1.",
    "answer": [
      "B"
    ]
  },
  {
    "number": "118",
    "question": "Your customer, ACME Corp, wants to store the Safes Data in Drive D instead of Drive C. Which file should you edit?",
    "options": [
      {
        "value": "A",
        "text": "TSparm.ini"
      },
      {
        "value": "B",
        "text": "Vault.ini"
      },
      {
        "value": "C",
        "text": "DBparm.ini"
      },
      {
        "value": "D",
        "text": "user.ini"
      }
    ],
    "explanation": "To store the Safes Data in a different drive, such as moving from Drive C to Drive D, you need to edit the TSparm.ini file. This file contains various parameters that configure the behavior of the Vault, including the location of the Safes Data. By editing the SafesDirectory parameter in the TSparm.ini file, you can specify a new path for the Safes Data, effectively changing the storage location to the desired drive1. References: * CyberArk's official documentation on managing files and documents, which includes information on how to store files in different locations within the Vault2. * Knowledge articles on how to move the PSMRecordings safe or other Vault data to a different drive, which provide step-by-step instructions and mention the TSparm.ini file1",
    "answer": [
      "A"
    ]
  },
  {
    "number": "119",
    "question": "For an account attached to a platform that requires Dual Control based on a Master Policy exception, how would you configure a group of users to access a password without approval.",
    "options": [
      {
        "value": "A",
        "text": "Create an exception to the Master Policy to exclude the group from the workflow process."
      },
      {
        "value": "B",
        "text": "Edith the master policy rule and modify the advanced' Access safe without approval' rule to include the group."
      },
      {
        "value": "C",
        "text": "On the safe in which the account is stored grant the group the' Access safe without audit' authorization."
      },
      {
        "value": "D",
        "text": "On the safe in which the account is stored grant the group the' Access safe without confirmation' authorization."
      }
    ],
    "explanation": "Dual Control is a feature that requires the approval of another user before accessing a password. It is  based on a Master Policy rule that applies to all accounts attached to platforms that have this rule enabled. However, there may be situations where a group of users needs to access a password without approval, such as in an emergency or for troubleshooting purposes. In this case, an exception can be made by granting the group the 'Access safe without confirmation' authorization on the safe in which the account is stored. This authorization bypasses the Dual Control workflow and allows the group to retrieve the password without waiting for approval. However, the password retrieval will still be audited and recorded in the Vault. ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "120",
    "question": "What must you specify when configuring a discovery scan for UNIX? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "Vault Administrator"
      },
      {
        "value": "B",
        "text": "CPM Scanner"
      },
      {
        "value": "C",
        "text": "root password for each machine"
      },
      {
        "value": "D",
        "text": "list of machines to scan"
      },
      {
        "value": "E",
        "text": "safe for discovered accounts"
      }
    ],
    "explanation": "When configuring a discovery scan for UNIX, you must specify the CPM Scanner and the list of machines to scan. The CPM Scanner is the component responsible for executing the discovery process, and it requires a list of target machines to scan for new and modified accounts and their dependencies. This list can be provided in the form of a CSV file for UNIX machines1. The discovery process will then scan the predefined machines to identify privileged accounts that should be onboarded into the Vault for secure and automated management according to enterprise compliance policies2. References: * CyberArk Docs - Manage discovery processes1 * CyberArk Docs - Scan for accounts using Account Discovery ",
    "answer": [
      "B",
      "D"
    ]
  },
  {
    "number": "121",
    "question": "Which values are acceptable in the address field of an Account?",
    "options": [
      {
        "value": "A",
        "text": "It must be a Fully Qualified Domain Name (FQDN)"
      },
      {
        "value": "B",
        "text": "It must be an IP address"
      },
      {
        "value": "C",
        "text": "It must be NetBIOS name"
      },
      {
        "value": "D",
        "text": "Any name that is resolvable on the Central Policy Manager (CPM) server is acceptable"
      }
    ],
    "explanation": "The address field of an Account is used to identify the target system where the Account is located. The CPM uses this address to connect to the target system and perform password management operations. Therefore, the address field can be any name that is resolvable on the CPM server, such as a FQDN, an IP address, a NetBIOS name, or a custom name defined in the hosts file of the CPM server. References: * Defender PAM Sample Items Study Guide, page 9, question 91 * CyberArk Privileged Access Security Implementation Guide, page 75, section \"Address\"",
    "answer": [
      "D"
    ]
  },
  {
    "number": "122",
    "question": "What is the chief benefit of PSM?",
    "options": [
      {
        "value": "A",
        "text": "Privileged session isolation"
      },
      {
        "value": "B",
        "text": "Automatic password management"
      },
      {
        "value": "C",
        "text": "Privileged session recording"
      },
      {
        "value": "D",
        "text": "'Privileged session isolation' and 'Privileged session recording'"
      }
    ],
    "explanation": "According to the web search results, the chief benefit of PSM is to provide both privileged session isolation and privileged session recording. Privileged session isolation means that the PSM server acts as a proxy between the user and the target machine, preventing the user from directly accessing the target machine or exposing the privileged account credentials. Privileged session recording means that the PSM server captures and stores a video and a transcript of the user's activity on the target machine, enabling auditing and monitoring of the privileged session. These benefits help to enhance the security and compliance of the privileged access management solution, as they prevent credential exposure, restrict unauthorized access, detect malicious activity, and provide evidence for forensic analysis",
    "answer": [
      "D"
    ]
  },
  {
    "number": "123",
    "question": "As long as you are a member of the Vault Admins group you can grant any permission on any safe.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "The Vault Admins group is a predefined group that is automatically created during the installation or upgrade of the Vault. This group has all possible permissions in the Vault, and can create and manage other users, groups, platforms, policies, safes, and accounts. However, this group is not automatically added to every safe in the Vault, but only to some system safes that are used for administrative purposes. Therefore, being a member of the Vault Admins group does not guarantee that you can grant any permission on any safe, unless you are also a member or an owner of that safe. To grant permissions on a safe, you need to have the Authorize safe members authorization on that safe,  which allows you to add or remove users or groups as safe members, and assign or revoke their authorizations. Alternatively, you can use the Administrator user, which is a predefined user that is a member of the Vault Admins group, and has all possible permissions on any safe in the Vault. References: * Predefined users and groups * Safe member authorizations",
    "answer": [
      "B"
    ]
  },
  {
    "number": "124",
    "question": "Target account platforms can be restricted to accounts that are stored m specific Safes using the Allowed Safes property.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "Target account platforms can be restricted to accounts that are stored in specific Safes using the Allowed Safes property. This property is a parameter that can be configured in the Platform Management settings for each platform. The Allowed Safes property specifies the name or names of the Safes where the platform can be applied. The default value is .*, which means that the platform can be used in any Safe. However, if you want to limit the platform to certain Safes, you can enter the name or names of the Safes, separated by a pipe (|) character. For example, if you want to restrict the platform to Safes called WindowsPasswords and LinuxPasswords, you can enter AllowedSafes=(WindowsPasswords)|(LinuxPasswords). This feature is useful for preventing unauthorized users from accessing passwords, especially if you implement the reconciliation functionality. It also helps the CPM to focus its search operations on specific Safes, instead of scanning all Safes it can see in the Vault1. References: * 1: Limit Platforms to Specific Safes",
    "answer": [
      "A"
    ]
  },
  {
    "number": "125",
    "question": "Via Password Vault Web Access (PVWA), a user initiates a PSM connection to the target Linux machine using RemoteApp. When the client's machine makes an RDP connection to the PSM server, which user will be utilized?",
    "options": [
      {
        "value": "A",
        "text": "Credentials stored in the Vault for the target machine"
      },
      {
        "value": "B",
        "text": "Shadowuser"
      },
      {
        "value": "C",
        "text": "PSMConnect"
      },
      {
        "value": "D",
        "text": "PSMAdminConnect"
      }
    ],
    "explanation": "According to the CyberArk Defender PAM documentation1, when a user initiates a PSM connection to the target Linux machine using RemoteApp via PVWA, the client's machine makes an RDP connection to the PSM server using the PSMConnect user. The PSMConnect user is a local or domain  user that starts PSM sessions on the PSM machine. The PSMConnect user has limited permissions and access rights on the PSM server, and its credentials are managed by the CPM. The PSMConnect user retrieves the credentials of the target account from the vault and uses them to establish a secure connection to the target machine. The user can then interact with the target machine through the PSM session, while the PSM server records and audits the session activity. ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "126",
    "question": "What is the purpose of a linked account?",
    "options": [
      {
        "value": "A",
        "text": "To ensure that a particular collection of accounts all have the same password."
      },
      {
        "value": "B",
        "text": "To ensure a particular set of accounts all change at the same time."
      },
      {
        "value": "C",
        "text": "To connect the CPNI to a target system."
      },
      {
        "value": "D",
        "text": "To allow more than one account to work together as part of a password management process."
      }
    ],
    "explanation": "A linked account is an account that is associated with another account to enable the password management process. A linked account can be used for various purposes, such as logging on to a target system, changing the password of another account, or enabling privileged commands. A linked account can be defined either on the platform level or on the account level, depending on the type and scope of the linked account. The types of linked accounts that are supported by CyberArk are1: * Logon account: An account that contains the password required to log on to a remote machine in order to perform a task using the regular account. A common use case for using a logon account is managing root accounts on a Unix system. The best practice for Unix systems is to disallow the root user from logging in using SSH. However, SSH is what the CPM uses to sign in to a system to manage the password. To manage the root password without violating this practice, the CPM establishes the session with a non-root account and then SUs to root (the target account). This is done using a linked account called a logon account. * Reconcile account: An account that contains the password used in reconciliation processes. Reconciliation is a process that restores the password of a privileged account to the value that is stored in the Vault, in case it is changed or out of sync. A reconcile account is a privileged account that has the permission to reset the password of another account on the target system. By associating a reconcile account with the target account, the CPM can use the reconcile account to restore the password of the target account, in case it is changed or out of sync. * Other additional accounts: Additional accounts can be used in various cases. For example: * Enable password: when managing network devices that require an enable password to access privileged mode. * Jump account: when using a custom plugin in a complex work flow that requires to first log on to a jump server. The other options are not the purpose of a linked account, because: * A. To ensure that a particular collection of accounts all have the same password. This is not the purpose of a linked account, but of a group account. A group account is an account that is associated with multiple target systems that share the same credentials. A group account allows the CPM to manage the password of multiple systems with a single password object in the Vault2.  * B. To ensure a particular set of accounts all change at the same time. This is not the purpose of a linked account, but of a password change schedule. A password change schedule is a feature that allows the administrator to define a time frame for changing the passwords of a set of accounts. A password change schedule can be configured either in the Master Policy or in the Platform settings3. * C. To connect the CPNI to a target system. This is not the purpose of a linked account, but of a service account. A service account is an account that is used by a service or an application to connect to a target * system. A service account can be managed by the Central Credential Provider (CCP), which is a component that provides applications and services with the credentials they need to access target systems4. References: * 1: Linked Accounts * 2: Group Accounts * 3: Password Change Schedule * 4: Service Accounts ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "127",
    "question": "A newly created platform allows users to access a Linux endpoint. When users click to connect, nothing happens. Which piece of the platform is missing?",
    "options": [
      {
        "value": "A",
        "text": "PSM-SSH Connection Component"
      },
      {
        "value": "B",
        "text": "UnixPrompts.ini"
      },
      {
        "value": "C",
        "text": "UnixProcess.ini"
      },
      {
        "value": "D",
        "text": "PSM-RDP Connection Component"
      }
    ],
    "explanation": "A platform is a set of parameters that defines how CyberArk manages passwords and sessions for a specific type of account or system. To allow users to access a Linux endpoint, the platform needs to have a PSM-SSH connection component, which enables transparent connections to Linux machines using the SSH protocol. The PSM-SSH connection component is configured in the Master Policy and defines the settings for the PSM connection, such as the port, the authentication method, and the terminal type. If the platform is missing the PSM-SSH connection component, the users will not be able to click to connect to the Linux endpoint. References: Connection Components, PSM-SSH Connection Component ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "128",
    "question": "In PVWA, you are attempting to play a recording made of a session by user jsmith, but there is no option to \"Fast Forward\" within the video. It plays and only allows you to skip between commands instead. You are also unable to download the video. What could be the cause? ",
    "options": [
      {
        "value": "A",
        "text": "Recording is of a PSM for SSH session."
      },
      {
        "value": "B",
        "text": "The browser you are using is out of date and needs an update to be supported."
      },
      {
        "value": "C",
        "text": "You do not have the \"View Audit\" permission on the safe where the account is stored."
      },
      {
        "value": "D",
        "text": "You need to update the recorder settings in the platform to enable screen capture every 10000 ms or less."
      }
    ],
    "explanation": "The inability to \"Fast Forward\" within a video recording in the PVWA and the restriction to only skip between commands suggests that the recording is of a PSM for SSH session. PSM for SSH sessions are typically recorded as text-based logs that capture command-level activities, which allows for skipping between commands but not fast-forwarding through a video timeline. Additionally, the lack of an option to download the video is consistent with the behavior of text-based session recordings, which do not provide a video file for download1. References: * CyberArk's official documentation on Recorded Sessions, which explains the playback functionalities and limitations of different types of session recordings1. * Information on configuring video and text recordings in PSM, which details how recordings are managed and the options available for different session types2. ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "129",
    "question": "What can you do to ensure each component server is operational?",
    "options": [
      {
        "value": "A",
        "text": "Logon to PVWA with v10 UI, navigate to Healthcheck, and validate each component server is connected to the Vault."
      },
      {
        "value": "B",
        "text": "Ping each component server to ensure connectivity."
      },
      {
        "value": "C",
        "text": "Use the PrivateArk client to connect to the Vault server and validate all the services are running."
      },
      {
        "value": "D",
        "text": "Install the Vault Server interface on a remote machine to avoid interactive logon to the Vault OS and review the ITALog.log through the Vault Server interface."
      }
    ],
    "explanation": "To ensure that each component server is operational, you can log on to the Privileged Vault Web Access (PVWA) with the version 10 user interface, navigate to the Healthcheck section, and validate that each component server is connected to the Vault. The System Health dashboard in PVWA provides a high-level visual representation of the health status of the different CyberArk components, including whether the Vault service is up and whether the component servers are connected1. References: * CyberArk Docs - Monitor system health  NEW QUESTIONS: 130 A Simple Mail Transfer Protocol (SMTP) integration is critical for monitoring Vault activity and facilitating workflow processes, such as Dual Control. A. True B. False  Answer: A Explanation According to the web search results, a Simple Mail Transfer Protocol (SMTP) integration is critical for monitoring Vault activity and facilitating workflow processes, such as Dual Control. SMTP is a protocol that enables the sending and receiving of email messages. By integrating SMTP with CyberArk Defender PAM, the Event Notification Engine (ENE) can automatically send email notifications about PAM activities to predefined users1. For example, the ENE can notify users about password requests, password confirmations, password changes, password verifications, password reconciliations, password access, password usage, password expiration, and password violations1. The ENE can also notify users about system events, such as Vault backup, Vault restore, Vault shutdown, Vault startup, and Vault license expiration1. These notifications help to monitor the Vault activity and ensure compliance with the security policies. SMTP integration is also essential for facilitating workflow processes, such as Dual Control. Dual Control is a feature that enables authorized Safe owners to either grant or deny requests to access accounts. This feature adds an additional measure of protection, in that it enables you to see who wants to access the information in the Safe, when, and for what purpose. The Master Policy enables organizations to ensure that passwords can only be retrieved after permission or 'confirmation' has been granted from an authorized Safe Owner(s). This is known as Dual Control2. SMTP integration enables the ENE to send email notifications to the requesters and the confirmers about the status of the password requests. The ENE can also send reminders to the confirmers if they have not responded to the requests within a specified time period2. These notifications help to streamline the workflow process and ensure timely and secure access to the accounts. References: * Email notifications - CyberArk * Dual Control - CyberArk ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "131",
    "question": "You are troubleshooting a PVWA slow response. Which log files should you analyze first? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "ITALog.log"
      },
      {
        "value": "B",
        "text": "web.config"
      },
      {
        "value": "C",
        "text": "CyberArk.WebApplication.log"
      },
      {
        "value": "D",
        "text": "CyberArk.WebConsole.log"
      }
    ],
    "explanation": "When troubleshooting a slow response in the Privileged Vault Web Access (PVWA), the first log files to analyze are the CyberArk.WebApplication.log and CyberArk.WebConsole.log. These logs contain detailed information about the activities carried out by the PVWA and can help identify any problems that may occur. The log files are created by the PVWA and stored on the Web server in the location specified in the LogFolder parameter in the web.config file1. By examining these logs, you can track business flows and troubleshoot failures without having to enable debug mode. References: * CyberArk Docs - PVWA Logging1",
    "answer": [
      "C",
      "D"
    ]
  },
  {
    "number": "132",
    "question": "What is the purpose of the PrivateArk Database service?",
    "options": [
      {
        "value": "A",
        "text": "Communicates with components"
      },
      {
        "value": "B",
        "text": "Sends email alerts from the Vault"
      },
      {
        "value": "C",
        "text": "Executes password changes"
      },
      {
        "value": "D",
        "text": "Maintains Vault metadata"
      }
    ],
    "explanation": "The purpose of the PrivateArk Database service is to maintain the Vault metadata, which includes the information about the Safes, accounts, policies, users, groups, and audit records that are stored in the Vault. The PrivateArk Database service is a Windows service that manages the database files that contain the Vault data. The PrivateArk Database service is responsible for creating, updating, deleting, and backing up the database files, as well as performing encryption and compression operations on the data1. The PrivateArk Database service is installed automatically as part of the Vault server installation and can be configured using the DBParm.ini file2. The other options are not the purpose of the PrivateArk Database service, although they may be related to other services or components of the Vault. The PrivateArk Server service is the service that communicates with the components, such as the PVWA, the CPM, the PSM, and the PTA, and handles the requests from the clients and components3. The Event Notification Engine service is the service that sends email alerts from the Vault, based on predefined events and recipients4. The Central Policy Manager component is the component that executes password changes, verifications, and reconciliations for the accounts that are managed by the Vault. References: * Server Components - CyberArk, section \"The PrivateArk Server process (Dbmain)\" * DBParm.ini - CyberArk, section \"Main parameters\" * Server Components - CyberArk, section \"The PrivateArk Server process (Dbmain)\" * Event Notification Engine - CyberArk, section \"Event Notification Engine\" * [Change Passwords - CyberArk], section \"Change Passwords\"",
    "answer": [
      "D"
    ]
  },
  {
    "number": "133",
    "question": "Users who have the 'Access Safe without confirmation' safe permission on a safe where accounts are configured for Dual control, still need to request approval to use the account.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "Users who have the 'Access Safe without confirmation' safe permission on a safe where accounts are configured for Dual control, do not need to request approval to use the account. The 'Access Safe without confirmation' safe permission is a special permission that allows a user to bypass the Dual control mechanism and access the accounts in the safe without requiring confirmation from other authorized users. This permission can be useful for emergency situations or trusted users who need immediate access to the accounts. However, this permission also increases the risk of unauthorized or malicious access, so it should be granted with caution and monitored closely1. References: * 1: Access without confirmation",
    "answer": [
      "B"
    ]
  },
  {
    "number": "134",
    "question": "You are creating a new Rest API user that utilizes CyberArk Authentication. What is a correct process to provision this user?",
    "options": [
      {
        "value": "A",
        "text": "Private Ark Client > Tools > Administrative Tools > Users and Groups > New > User"
      },
      {
        "value": "B",
        "text": "Private Ark Client > Tools > Administrative Tools > Directory Mapping > Add"
      },
      {
        "value": "C",
        "text": "PVWA > User Provisioning > LDAP Integration > Add Mapping"
      },
      {
        "value": "D",
        "text": "PVWA > User Provisioning > Users and Groups > New > User"
      }
    ],
    "explanation": "To provision a new Rest API user that utilizes CyberArk Authentication, the correct process involves using the PVWA (Password Vault Web Access). You would navigate to the User Provisioning section, then to Users and Groups, and select New > User. This allows you to create a new user that can be configured for Rest API access with the appropriate authentication method1. References: * CyberArk's official documentation on implementing Privileged Account Security Web Services provides information on using REST APIs to create, list, modify, and delete entities in PAM - SelfHosted from within programs and scripts, which includes user provisioning1. * Additional details on the process and best practices for creating Rest API users can be found in the CyberArk Privileged Access Manager documentation and training resources",
    "answer": [
      "D"
    ]
  },
  {
    "number": "135",
    "question": "Which utilities could you use to change debugging levels on the vault without having to restart the vault. Select all that apply.",
    "options": [
      {
        "value": "A",
        "text": "PAR Agent"
      },
      {
        "value": "B",
        "text": "PrivateArk Server Central Administration"
      },
      {
        "value": "C",
        "text": "Edit DBParm.ini in a text editor."
      },
      {
        "value": "D",
        "text": "Setup.exe"
      }
    ],
    "explanation": "To change debugging levels on the vault without having to restart the vault, you can use the following utilities: * PAR Agent: This is a utility that runs on the vault server and allows you to change the debug level of the vault by editing the PARAgent.ini file. You can set the EnableTrace parameter to yes and specify the debug level in the DebugLevel parameter. The changes will take effect immediately without restarting the vault. The log file is located in the PARAgent.log file1. * PrivateArk Server Central Administration: This is a graphical user interface that runs on the vault server and allows you to change the debug level of the vault by selecting the vault server and clicking the Debug button. You can choose the debug level from a list of predefined options or enter a custom value. The changes will take effect immediately without restarting the vault. The log files are located in the Trace.dX files, where X is a number from 0 to 42. You cannot use the following utilities to change debugging levels on the vault without having to restart the vault: * Edit DBParm.ini in a text editor: This is a configuration file that stores the vault parameters, such as the database name, port, and password. Editing this file does not affect the debug level of the vault, and requires restarting the vault for the changes to take effect3. * Setup.exe: This is an installation program that runs on the vault server and allows you to install, upgrade, or uninstall the vault. It does not allow you to change the debug level of the vault, and requires restarting the vault for any changes to take effect4. References: * 1: Configure Debug Levels, Vault section, PARAgent subsection * 2: Configure Debug Levels, Vault section, PrivateArk Server Central Administration subsection * 3: CyberArk Privileged Access Security Implementation Guide, Chapter 2: Installing the Vault, Section: Configuring the Vault, Subsection: DBParm.ini * 4: CyberArk Privileged Access Security Implementation Guide, Chapter 2: Installing the Vault, Section: Installing the Vault ",
    "answer": [
      "A",
      "B"
    ]
  },
  {
    "number": "136",
    "question": "Due to network activity, ACME Corp's PrivateArk Server became active on the OR Vault while the Primary Vault was also running normally. All the components continued to point to the Primary Vault. Which steps should you perform to restore DR replication to normal?",
    "options": [
      {
        "value": "A",
        "text": "Replicate data from DR Vault to Primary Vault > Shutdown PrivateArk Server on DR Vault > Start replication on DR vault"
      },
      {
        "value": "B",
        "text": "Shutdown PrivateArk Server on DR Vault > Start replication on DR vault"
      },
      {
        "value": "C",
        "text": "Shutdown PrivateArk Server on Primary Vault > Replicate data from DR Vault to Primary Vault > Shutdown PrivateArk Server on DR Vault > Start replication on DR vault"
      },
      {
        "value": "D",
        "text": "Shutdown PrivateArk Server on DR Vault > Replicate data from DR Vault to Primary Vault > Shutdown PrivateArk Server on DR Vault > Start replication on DR vault"
      }
    ],
    "explanation": "To restore DR replication to normal after network activity caused the PrivateArk Server on the DR Vault to become active while the Primary Vault was also running, you should first shut down the PrivateArk Server on the DR Vault. This ensures that the DR Vault is no longer active and can be prepared for replication. After shutting down the server, you should then start the replication process on the DR Vault to synchronize the data from the Primary Vault1. References: * CyberArk's official documentation on initiating a DR failback to the Production Vault provides a detailed procedure for restoring DR replication to normal1. * Additional information on monitoring backup and DR replications can be found in CyberArk's documentation2. * For further study and understanding of the CyberArk Defender PAM course objectives and documents, the official CyberArk training resources and study guides are recommended3.",
    "answer": [
      "B"
    ]
  },
  {
    "number": "137",
    "question": "What is required to enable access over SSH to a Unix account through both PSM and PSMP?",
    "options": [
      {
        "value": "A",
        "text": "The platform must contain connection components for PSM-SSH and PSMP-SSH."
      },
      {
        "value": "B",
        "text": "PSM and PSMP must already have stored the SSH Fingerprint for the Unix host."
      },
      {
        "value": "C",
        "text": "The 'Enable PSMP' setting in the Unix platform must be set to Yes."
      },
      {
        "value": "D",
        "text": "A duplicate platform (Called) with the PSMP settings must be created."
      }
    ],
    "explanation": "To enable access over SSH to a Unix account through both Privileged Session Manager (PSM) and Privileged Session Manager Proxy (PSMP), the platform must contain the necessary connection components for both PSM-SSH and PSMP-SSH. This ensures that the system can handle SSH connections through PSM for a native user experience and through PSMP for secure, transparent connections to remote systems12. References: * CyberArk Docs: Connect through PSM for SSH1 * CyberArk Docs: Connect to Unix machines (using PSM for SSH)2",
    "answer": [
      "A"
    ]
  },
  {
    "number": "138",
    "question": "A Logon Account can be specified in the Master Policy.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "A Logon Account cannot be specified in the Master Policy. The Master Policy is a set of rules that define the security and compliance policy of privileged accounts in the organization, such as access workflows, password management, session monitoring, and auditing1. The Master Policy does not include any technical settings that determine how the system manages accounts on various platforms1. A Logon Account is a technical setting that defines the account that the CPM uses to log on to a target system and perform password management tasks, such as changing, verifying, or reconciling passwords2. A Logon Account can be specified in the Platform Management settings, which are configured by the IT administrator for each platform2. The Platform Management settings are independent of the Master Policy and can be customized according to the organization's environment and security policies1. References: * The Master Policy * [Platform Management]",
    "answer": [
      "B"
    ]
  },
  {
    "number": "139",
    "question": "Which of the following properties are mandatory when adding accounts from a file? (Choose three.)",
    "options": [
      {
        "value": "A",
        "text": "Safe Name"
      },
      {
        "value": "B",
        "text": "Platform ID"
      },
      {
        "value": "C",
        "text": "All required properties specified in the Platform"
      },
      {
        "value": "D",
        "text": "Username"
      },
      {
        "value": "E",
        "text": "Address"
      },
      {
        "value": "F",
        "text": "Hostname"
      }
    ],
    "explanation": "When adding accounts from a file, certain properties are mandatory to ensure that the accounts can be properly managed within the CyberArk Privileged Access Security system. The Safe Name is required to determine where the account will be stored. The Platform ID is necessary to apply the correct management policies to the account. Additionally, all required properties specified in the Platform must be included to meet the specific requirements for account management as defined by the platform configuration1. References: * CyberArk's official documentation on adding multiple accounts from a file, which outlines the mandatory information needed for each account, including Safe Name, Platform ID, and other required properties based on the account's policy requirements1.",
    "answer": [
      "A",
      "B",
      "C"
    ]
  },
  {
    "number": "140",
    "question": "The Password upload utility can be used to create safes.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "The Password Upload utility can be used to create safes, as well as password objects, folders, and platforms. The Password Upload utility works with the CyberArk Password Vault to create password objects from a passwords list and store them in the Vault. This enables you to upload large numbers of passwords automatically and makes the Vault implementation process quicker and more automatic. The Password Upload utility initiates the Vault environment required to store passwords in the safe and start working with them. This includes creating new safes, adding the CPM user as a safe owner, and sharing the safe with the Password Vault Web Access1. References: * 1: Password Upload Utility ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "141",
    "question": "To change the safe where recordings are kept for a specific platform, which setting must you update in the platform configuration?",
    "options": [
      {
        "value": "A",
        "text": "SessionRecorderSafe Most Voted"
      },
      {
        "value": "B",
        "text": "SessionSafe"
      },
      {
        "value": "C",
        "text": "RecordingsPath"
      },
      {
        "value": "D",
        "text": "RecordingLocation"
      }
    ],
    "explanation": "To change the safe where recordings are kept for a specific platform, you must update the SessionRecorderSafe setting in the platform configuration. This setting specifies the name of the safe where the Privileged Session Manager (PSM) recordings will be stored. After updating the SessionRecorderSafe setting, you need to restart the PSM service or wait for the new settings to be applied, which typically takes about 10 minutes. Once the new settings are in effect, any new PSM sessions initiated will have their recordings stored in the newly specified safe1. References: * CyberArk Docs - How to Create/Change/Configure PSM Recording Safes",
    "answer": [
      "A"
    ]
  },
  {
    "number": "142",
    "question": "When the CPM connects to a database, which interface is most commonly used?",
    "options": [
      {
        "value": "A",
        "text": "Kerberos"
      },
      {
        "value": "B",
        "text": "ODBC"
      },
      {
        "value": "C",
        "text": "VBScript"
      },
      {
        "value": "D",
        "text": "Sybase"
      }
    ],
    "explanation": "The Central Policy Manager (CPM) in CyberArk most commonly uses the ODBC (Open Database Connectivity) interface when connecting to a database. ODBC is a standard API for accessing database management systems (DBMS). The CPM supports remote password management on all databases that support ODBC connections, and the machine running the CPM must support ODBC, version 2.7 and higher1. References: * CyberArk Docs: Databases that support ODBC connections1",
    "answer": [
      "B"
    ]
  },
  {
    "number": "143",
    "question": "You need to enable the PSM for all platforms. Where do you perform this task?",
    "options": [
      {
        "value": "A",
        "text": "Platform Management > (Platform) > UI & Workflows"
      },
      {
        "value": "B",
        "text": "Master Policy > Session Management"
      },
      {
        "value": "C",
        "text": "Master Policy > Privileged Access Workflows"
      },
      {
        "value": "D",
        "text": "Administration > Options > Connection Components"
      }
    ],
    "explanation": "To enable PSM for specific platforms, you need to go to Platform Management, select the platform you want to configure, click Edit, expand UI & Workflows, and select Privileged Session Management. There you can customize the PSM settings for that platform, such as the PSM server ID, the connection components, the PSM connection method, and the PSM recording options. You can also disable dual control for PSM connections if needed. References: Configure PSM for Specific Platforms",
    "answer": [
      "A"
    ]
  },
  {
    "number": "144",
    "question": "An auditor initiates a live monitoring session to PSM server to view an ongoing live session. When the auditor's machine makes an RDP connection the PSM server, which user will be used?",
    "options": [
      {
        "value": "A",
        "text": "PSMAdminConnect"
      },
      {
        "value": "B",
        "text": "Shadowuser"
      },
      {
        "value": "C",
        "text": "PSMConnect"
      },
      {
        "value": "D",
        "text": "Credentials stored in the Vault for the target machine"
      }
    ],
    "explanation": "According to the web search results, when an auditor initiates a live monitoring session to PSM server to view an ongoing live session, the auditor's machine makes an RDP connection to the PSM server using the PSMAdminConnect user. The PSMAdminConnect user is a local or domain user that starts PSM sessions on the PSM machine for authorized users who want to monitor or terminate  active sessions1. The PSMAdminConnect user has limited permissions and access rights on the PSM server, and its credentials are managed by the CPM. The PSMAdminConnect user retrieves the credentials of the target account from the vault and uses them to establish a secure connection to the target machine. The auditor can then view the live session through the PSM session, while the PSM server records and audits the session activity.",
    "answer": [
      "A"
    ]
  },
  {
    "number": "145",
    "question": "The primary purpose of exclusive accounts is to ensure non-repudiation (Individual accountability).",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "The primary purpose of exclusive accounts is to ensure non-repudiation (individual accountability). Exclusive accounts are accounts that can only be used by one user at a time, and are locked during usage. This means that no other user can access the same account until the current user releases it or the session expires. By using exclusive accounts, the organization can enforce individual accountability and traceability for the actions performed on the target systems. Exclusive accounts also reduce the risk of credential theft and unauthorized access, as the passwords are changed every time they are retrieved by a user1. Exclusive accounts can be configured in the Master Policy under the Password Management section, by enabling the Exclusive Access rule2. References: * 1: The Master Policy, One Time Password subsection * 2: The Master Policy, Exclusive Access subsection ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "146",
    "question": "You have been asked to secure a set of shared accounts in CyberArk whose passwords will need to be used by end users. The account owner wants to be able to track who was using an account at any given moment. Which security configuration should you recommend?",
    "options": [
      {
        "value": "A",
        "text": "Configure one-time passwords for the appropriate platform in Master Policy."
      },
      {
        "value": "B",
        "text": "Configure shared account mode on the appropriate safe."
      },
      {
        "value": "C",
        "text": "Configure both one-time passwords and exclusive access for the appropriate platform in Master Policy."
      },
      {
        "value": "D",
        "text": "Configure object level access control on the appropriate safe."
      }
    ],
    "explanation": "One-time passwords and exclusive access are security features that can be configured for a platform in the Master Policy. These features enhance the security and accountability of shared accounts by ensuring that each password is used only once and by only one user at a time. One-time passwords  generate a new password for each check-out and check-in of an account, preventing password reuse and exposure. Exclusive access prevents multiple users from accessing the same account simultaneously, avoiding conflicts and confusion. By configuring both one-time passwords and exclusive access for the appropriate platform, the account owner can track who was using an account at any given moment and ensure that the passwords are always secure and unique. References: OneTime Passwords, Exclusive Access, Master Policy ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "147",
    "question": "How do you create a cold storage backup?",
    "options": [
      {
        "value": "A",
        "text": "On the DR Vault, install PAReplicate according to the Installation guide, configure the logon ini file, and define the Schedule tasks for full and incremental backups."
      },
      {
        "value": "B",
        "text": "Install the Vault Backup utility on a different machine from the Enterprise Password Vault server and trigger the full backup."
      },
      {
        "value": "C",
        "text": "Configure the backup options in the PVWA."
      },
      {
        "value": "D",
        "text": "On the DR Vault, configure the cold storage backup path in TSParm.ini file."
      }
    ],
    "explanation": "To create a cold storage backup, you would install the PAReplicate utility on the DR Vault as per the installation guide. This utility is part of the CyberArk Vault's backup solution and is used to export the encrypted contents of your Safes securely to a computer outside the Vault environment. After installation, you would configure the logon ini file with the necessary credentials and define the scheduled tasks for both full and incremental backups. This ensures that the Safes are regularly backed up and that the data is available for recovery if needed1. References: * CyberArk's official documentation on using the CyberArk Backup Process, which includes details on the PAReplicate utility and how to configure it for cold storage backups1. * Additional information on installing the Vault Backup Utility and configuring backup options, which * provides context for the correct answer ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "149",
    "question": "Which command configures email alerts within PTA if settings need to be changed post install?",
    "options": [
      {
        "value": "A",
        "text": "/opt/tomcat/utility/emailConfiguration.sh"
      },
      {
        "value": "B",
        "text": "/opt/PTA/emailConfiguration.sh"
      },
      {
        "value": "C",
        "text": "/opt/PTA/utility/emailConfig.sh"
      },
      {
        "value": "D",
        "text": "/opt/tomcat/utility/emailSetup.sh"
      }
    ],
    "explanation": "The command to configure email alerts within PTA (Privileged Threat Analytics) after the initial installation is /opt/tomcat/utility/emailConfiguration.sh. This command is used to start the PTA utility that allows you to set up email notifications for various alerts. During the configuration process, you will be prompted to enter details such as the SMTP/S protocol, email server IP address, SMTP port, sender's email address, and recipient's email address. If the mail server requires authentication, you will also need to provide the username and password for the user that will send email notifications1. References: * CyberArk's official documentation provides a detailed procedure on how to configure PTA to send alerts to emails, including the use of the /opt/tomcat/utility/emailConfiguration.sh command ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "150",
    "question": "What is the purpose of the password change process?",
    "options": [
      {
        "value": "A",
        "text": "To test that CyberArk is storing accurate credentials for accounts"
      },
      {
        "value": "B",
        "text": "To change the password of an account according to organizationally defined password rules"
      },
      {
        "value": "C",
        "text": "To allow CyberArk to manage unknown or lost credentials"
      },
      {
        "value": "D",
        "text": "To generate a new complex password"
      }
    ],
    "explanation": "The purpose of the password change process is to change the password of an account according to organizationally defined password rules. The password change process is a feature of CyberArk that enables the Central Policy Manager (CPM) to manage the passwords of privileged accounts that are stored in the Vault. The CPM can change the passwords automatically or manually, based on predefined policies, schedules, or user requests. The password change process ensures that the passwords are secure, compliant, and synchronized with the target systems and the Vault. The  password change process also supports different types of accounts, such as one-time passwords, exclusive accounts, and dual accounts1. The other options are not the main purpose of the password change process, although they may be related to some aspects of it. The password change process does not test that CyberArk is storing accurate credentials for accounts, although it may verify the password validity before changing it. The password change process does not allow CyberArk to manage unknown or lost credentials, although it may reconcile the passwords if they are out of sync with the target systems. The password change process does not generate a new complex password, although it may use a random password generation mechanism to create a new password that meets the password policy requirements. References: * Change Passwords - CyberArk, section \"Change Passwords\" ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "151",
    "question": "Which one the following reports is NOT generated by using the PVWA?",
    "options": [
      {
        "value": "A",
        "text": "Accounts Inventory"
      },
      {
        "value": "B",
        "text": "Application Inventory"
      },
      {
        "value": "C",
        "text": "Sales List"
      },
      {
        "value": "D",
        "text": "Convince Status"
      }
    ],
    "explanation": "The PVWA can generate various reports on the privileged accounts and applications in the system, based on different filters and criteria. However, the Safes List report is not one of them. The Safes List report is generated by using the PrivateArk Client, and it provides a list of Safes and their properties according to location. References: Defender-PAM Study Guide, Reports and Audits ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "152",
    "question": "Which dependent accounts does the CPM support out-of-the-box? (Choose three.)",
    "options": [
      {
        "value": "A",
        "text": "Solaris Configuration file"
      },
      {
        "value": "B",
        "text": "Windows Services"
      },
      {
        "value": "C",
        "text": "Windows Scheduled"
      },
      {
        "value": "D",
        "text": "Windows DCOM Applications"
      },
      {
        "value": "E",
        "text": "Windows Registry"
      },
      {
        "value": "F",
        "text": "Key Tab file"
      }
    ],
    "explanation": "Dependent accounts are accounts that represent resources such as Windows Services, Windows Scheduled Tasks, and others, which are accessed from a target machine and require the same credentials as the target machine. The CyberArk Privileged Account Security Solution's Central Policy Manager (CPM) supports out-of-the-box dependent accounts for Windows Services, Windows Scheduled Tasks, and Windows Registry. When changing a password, the CPM synchronizes the target account password with all other occurrences of that password in any related dependent accounts. This ensures that all dependent accounts are updated simultaneously to maintain security and functionality12. References: * CyberArk Docs: Manage dependent accounts1 * CyberArk Docs: Supported dependent accounts ",
    "answer": [
      "B",
      "C",
      "E"
    ]
  },
  {
    "number": "153",
    "question": "You are configuring CyberArk to use HTML5 gateways exclusively for PSM connections. In the PVWA, where do you set DefaultConnectionMethod to HTML5?",
    "options": [
      {
        "value": "A",
        "text": "Options > Privileged Session Management UI"
      },
      {
        "value": "B",
        "text": "Options > Privileged Session Management"
      },
      {
        "value": "C",
        "text": "Options > Privileged Session Management Defaults"
      },
      {
        "value": "D",
        "text": "Options > Privileged Session Management Interface"
      }
    ],
    "explanation": "To configure CyberArk to use HTML5 gateways exclusively for PSM connections, you need to set the DefaultConnectionMethod to HTML5 in the PVWA. This is done by logging in to the PVWA with an administrative user, navigating to Options > Privileged Session Management UI, and setting the DefaultConnectionMethod to HTML51. This configuration ensures that HTML5 sessions are triggered only for PSM machines associated with the HTML5 Gateway1. References: * CyberArk Docs - Secure Access with an HTML5 Gateway1 ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "155",
    "question": "When running a \"Privileged Accounts Inventory\" Report through the Reports page in PVWA on a specific safe, which permission/s are required on that safe to show complete account inventory information?",
    "options": [
      {
        "value": "A",
        "text": "List Accounts, View Safe Members"
      },
      {
        "value": "B",
        "text": "Manage Safe Owners"
      },
      {
        "value": "C",
        "text": "List Accounts, Access Safe without confirmation"
      },
      {
        "value": "D",
        "text": "Manage Safe, View Audit"
      }
    ],
    "explanation": "The Privileged Accounts Inventory Report provides information about all the privileged accounts in the system, based on different filters, such as safe, platform, policy, and owner. To run this report through the Reports page in PVWA on a specific safe, the user needs to have the following permissions on that safe: * List Accounts: This permission allows the user to view the accounts in the safe and their properties, such as name, address, platform, and policy. * View Safe Members: This permission allows the user to view the members of the safe and their authorizations, such as owners, users, and groups. These permissions are required to show complete account inventory information for the specific safe. Other permissions, such as Manage Safe Owners, Access Safe without confirmation, Manage Safe, and View Audit, are not relevant for this report. References: Reports and Audits - CyberArk, Safe Member Authorizations ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "156",
    "question": "Time of day or day of week restrictions on when password verifications can occur configured in ____________________.",
    "options": [
      {
        "value": "A",
        "text": "The Master Policy"
      },
      {
        "value": "B",
        "text": "The Platform settings"
      },
      {
        "value": "C",
        "text": "The Safe settings"
      },
      {
        "value": "D",
        "text": "The Account Details"
      }
    ],
    "explanation": "Time of day or day of week restrictions on when password verifications can occur are configured in the Safe settings. This is a security feature that prevents Safes from being opened except at certain times (e.g., 8 a.m. to 5 p.m.). If a user tries to enter at a time that has not been designated for access, they will receive a message that informs them that the Safe is unavailable. References: Advanced Safe Management ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "157",
    "question": "A user with administrative privileges to the vault can only grant other users privileges that he himself has.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "A user with administrative privileges to the vault can grant other users privileges that he himself does not have, as long as he has the Authorize Users authorization on the Vault. The Authorize Users authorization enables a user to add or remove other users or groups as Vault members, and assign or revoke their authorizations. A user with this authorization can grant any privilege to any other user or group, regardless of his own privileges. However, this authorization does not allow a user to change his own privileges or the privileges of other users who have the same authorization1. References: * 1: Vault Member Authorizations ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "158",
    "question": "What is the purpose of the PrivateArk Server service?",
    "options": [
      {
        "value": "A",
        "text": "Executes password changes"
      },
      {
        "value": "B",
        "text": "Maintains Vault metadata"
      },
      {
        "value": "C",
        "text": "Makes Vault data accessible to components"
      },
      {
        "value": "D",
        "text": "Sends email alerts from the Vault"
      }
    ],
    "explanation": "The purpose of the PrivateArk Server service is to make Vault data accessible to components, such as the PVWA, the CPM, the PSM, and the PTA, and handle the requests from the clients and components. The PrivateArk Server service is a Windows service that runs the Vault and communicates with the PrivateArk Database service, which maintains the Vault metadata. The PrivateArk Server service can start automatically or manually depending on the Server's key configuration. The PrivateArk Server service can also be run in \"console\" mode for troubleshooting purposes1. The other options are not the purpose of the PrivateArk Server service, although they may be related to other services or components of the Vault. The Central Policy Manager component is the component that executes password changes, verifications, and reconciliations for the accounts that are managed by the Vault. The Event Notification Engine service is the service that sends email alerts from the Vault, based on predefined events and recipients. The PrivateArk Client is a utility that allows the Vault administrator to access and manage the Vault data, users, groups, policies, and settings. References: * Server Components - CyberArk, section \"The PrivateArk Server process (Dbmain)\" ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "159",
    "question": "The vault supports Role Based Access Control.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "The vault supports Role Based Access Control (RBAC), which is a method of granting access to resources based on the roles of users or groups. RBAC enables the administrator to define roles that represent different functions or responsibilities in the organization, and assign permissions to those roles according to the principle of least privilege. Users or groups can then be assigned to one or more roles, and inherit the permissions of those roles. RBAC simplifies the management of access control by reducing the complexity and redundancy of assigning permissions to individual users or groups. RBAC also enhances security and compliance by ensuring that users or groups only have the minimum level of access required to perform their tasks1. References: * 1: Role Based Access Control ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "160",
    "question": "The Active Directory User configured for Windows Discovery needs which permission(s) or membership?",
    "options": [
      {
        "value": "A",
        "text": "Member of Domain Admin Group"
      },
      {
        "value": "B",
        "text": "Member of LDAP Admin Group"
      },
      {
        "value": "C",
        "text": "Read and Write Permissions"
      },
      {
        "value": "D",
        "text": "Read Only Permissions"
      }
    ],
    "explanation": "The Active Directory User configured for Windows Discovery requires Read Only Permissions. This level of permission allows the user to query and discover objects within the Active Directory without the ability to modify any objects or settings. Having read-only access is sufficient for discovery purposes, as it enables the user to retrieve necessary information without posing a risk of unintended changes to the directory1. References: * Microsoft Learn: Configure discovery methods1",
    "answer": [
      "D"
    ]
  },
  {
    "number": "161",
    "question": "How does the Vault administrator apply a new license file?",
    "options": [
      {
        "value": "A",
        "text": "Upload the license.xml file to the system Safe and restart the PrivateArk Server service"
      },
      {
        "value": "B",
        "text": "Upload the license.xml file to the system Safe"
      },
      {
        "value": "C",
        "text": "Upload the license.xml file to the Vault Internal Safe and restart the PrivateArk Server service"
      },
      {
        "value": "D",
        "text": "Upload the license.xml file to the Vault Internal Safe"
      }
    ],
    "explanation": "According to the CyberArk Defender PAM documentation1, the Vault administrator can apply a new license file by uploading the license.xml file to the Vault Internal Safe and restarting the PrivateArk Server service. The Vault Internal Safe is a special Safe that contains the Vault configuration files, including the license file. The Vault administrator can access this Safe from the PrivateArk Client and replace the existing license file with the new one. After that, the Vault administrator must restart the PrivateArk Server service for the changes to take effect. This procedure can be done either from the Vault machine or from a remote machine. References: * Manage the CyberArk License - CyberArk ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "162",
    "question": "Which keys are required to be present in order to start the PrivateArk Server service?",
    "options": [
      {
        "value": "A",
        "text": "Recovery public key"
      },
      {
        "value": "B",
        "text": "Recovery private key"
      },
      {
        "value": "C",
        "text": "Server key"
      },
      {
        "value": "D",
        "text": "Safe key"
      }
    ],
    "explanation": "The server key and the public recovery key are required to be present in order to start the PrivateArk Server service. The server key opens the Vault, much like the key of a physical Vault. The public recovery key is part of the asymmetric recovery key that enables the Master User to log on to the Vault in case of a disaster. The server key and the public recovery key are usually stored on a removable media, such as a disk or CD, so that they can be safely secured in a physical safe. The recovery private key and the safe key are not needed to start the PrivateArk Server service. The recovery private key is only used for recovery purposes and the safe key is only used to access a specific safe that is defined with an external key. References: Server keys, Server Components ",
    "answer": [
      "A",
      "C"
    ]
  },
  {
    "number": "164",
    "question": "Which user is automatically added to all Safes and cannot be removed?",
    "options": [
      {
        "value": "A",
        "text": "Auditor"
      },
      {
        "value": "B",
        "text": "Administrator"
      },
      {
        "value": "C",
        "text": "Master"
      },
      {
        "value": "D",
        "text": "Operator"
      }
    ],
    "explanation": "The user that is automatically added to all Safes and cannot be removed is the Master user. The Master user is a predefined user that is created during the Vault installation and has full permissions on all Safes and accounts. The Master user is the only user that can perform certain tasks, such as creating other predefined users, managing the Vault configuration, and restoring the Vault from a backup. The Master user cannot be deleted or modified by any other user, and is always a member of every Safe12. References: * Predefined users and groups - CyberArk, section \"Master\" * Safes and Safe members - CyberArk, section \"Safe members overview\" ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "166",
    "question": "For a safe with Object Level Access enabled you can turn off Object Level Access Control when it no longer needed on the safe.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "According to the CyberArk documentation1, once Object Level Access Control is enabled for a Safe, it cannot be disabled. This feature allows granular control over user access to passwords and files in the Safe, regardless of their Safe level member authorizations2. To enable Object Level Access Control, users need to have the Manage Safe authorization in the Vault1.  NEW QUESTION: 167 PTA can automatically suspend sessions if suspicious activities are detected in a privileged session, but only if the session is made via the CyberArk PSM. A. True B. False, the PTA can suspend sessions whether the session is made via the PSM or not  Answer: B Explanation The PTA can automatically suspend sessions if suspicious activities are detected in a privileged session, regardless of the session method. The PTA can suspend sessions that are made via the PSM, the PVWA, or directly to the target system. The PTA can also suspend sessions that are made via SSH, RDP, or other protocols. References: * Defender PAM Sample Items Study Guide, page 24 * PTA User Guide, page 17 ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "168",
    "question": "Which of the following components can be used to create a tape backup of the Vault?",
    "options": [
      {
        "value": "A",
        "text": "Disaster Recovery"
      },
      {
        "value": "B",
        "text": "Distributed Vaults"
      },
      {
        "value": "C",
        "text": "Replicate"
      },
      {
        "value": "D",
        "text": "High Availability"
      }
    ],
    "explanation": "The Replicate component can be used to create a tape backup of the Vault. The Replicate component is a utility that exports the encrypted contents of the Safes and the Vault metadata to a computer outside the Vault environment. A global backup system can then access the replicated files and copy them to a tape or any other backup media. The Replicate component is part of the CyberArk Backup Process, which provides a secure and easy method of backing up and restoring the Vault data12. The other components are not related to the tape backup of the Vault. Disaster Recovery is a feature that enables the Vault to recover from a catastrophic failure by using a standby Vault server3. Distributed Vaults is a feature that enables the Vault to synchronize data with other Vaults in different locations4. High Availability is a feature that enables the Vault to maintain continuous operation by using a primary and a secondary Vault server. References: * Use the CyberArk Backup Process - CyberArk, section \"Use the CyberArk Backup Process\" * Install the Vault Backup Utility - CyberArk, section \"Backup utilities\" * Disaster Recovery - CyberArk, section \"Disaster Recovery\"  * Distributed Vaults - CyberArk, section \"Distributed Vaults\" * [High Availability - CyberArk], section \"High Availability\" ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "169",
    "question": "PSM for Windows (previously known as \"RDP Proxy\") supports connections to the following target systems",
    "options": [
      {
        "value": "A",
        "text": "Windows"
      },
      {
        "value": "B",
        "text": "UNIX"
      },
      {
        "value": "C",
        "text": "Oracle"
      },
      {
        "value": "D",
        "text": "All of the above"
      }
    ],
    "explanation": "PSM for Windows supports connections to various types of target systems, including Windows, UNIX, Oracle, and others. PSM for Windows uses different connection components to establish and manage the sessions, depending on the type and protocol of the target system. For example, PSMRDP is used for Windows systems, PSM-SSH and PSM-Telnet are used for UNIX systems, PSM-Toad and PSM-SQLPlus are used for Oracle databases, and so on. References: * PSM for Windows * Connect through Privileged Session Manager for Windows * Supported connection components",
    "answer": [
      "D"
    ]
  },
  {
    "number": "170",
    "question": "Which of the following logs contains information about errors related to PTA?",
    "options": [
      {
        "value": "A",
        "text": "ITAlog.log"
      },
      {
        "value": "B",
        "text": "diamond.log"
      },
      {
        "value": "C",
        "text": "pm_error.log"
      },
      {
        "value": "D",
        "text": "WebApplication.log"
      }
    ],
    "explanation": "According to the web search results, the diamond.log is the main log file that records the PTA system activities, such as receiving and processing events, generating alerts, and sending notifications1. The diamond.log also contains information about errors related to PTA, such as connection failures, configuration issues, parsing problems, or internal exceptions2. The diamond.log can be found in the /opt/tomcat/logs directory on the PTA machine1. The debug level of the diamond.log can be changed using the changeLogLevel.sh utility or manually editing the log4j.properties file1. The diamond.log can be used for troubleshooting PTA issues and viewing statistics  NEW QUESTION: 76 Which parameters can be used to harden the Credential Files (CredFiles) while using CreateCredFile Utility? (Choose three.) A. Operating System Username B. Host IP Address C. Client Hostname D. Operating System Type (Linux/Windows/HP-UX) E. Vault IP Address F. Time Frame  Answer: B,C,E Explanation When using the CreateCredFile Utility to harden Credential Files (CredFiles), it is important to include parameters that enhance security. The Host IP Address, Client Hostname, and Vault IP Address are parameters that can be used to specify the environment in which the CredFile is valid, thereby restricting its use to specific machines or networks1. This helps prevent unauthorized access to the CredFile and ensures that it is only used in the intended context. References: * CyberArk's official documentation on the CreateCredFile utility provides insights into the security mechanisms used to protect credential files, including the use of environmental key materials such as application-based, machine-based, and component-based materials1. * For a deeper understanding of how to secure Credential Files and the use of the CreateCredFile Utility, refer to the CyberArk Defender PAM course materials and study guide2. ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "171",
    "question": "Which statement is true about setting the reconcile account at the platform level?",
    "options": [
      {
        "value": "A",
        "text": "This is the only way to enable automatic reconciliation of account passwords."
      },
      {
        "value": "B",
        "text": "CPM performance will be improved when the reconcile account is set at the platform level."
      },
      {
        "value": "C",
        "text": "A rule can be used to specify the reconcile account dynamically or a specific reconcile account can be selected."
      },
      {
        "value": "D",
        "text": "This configuration prevents the association from becoming broken if the reconcile account is moved to a different safe."
      }
    ],
    "explanation": "Setting the reconcile account at the platform level allows for flexibility in how the reconcile account is specified. A rule can be used to dynamically determine the appropriate reconcile account, or a specific reconcile account can be selected and configured directly in the platform settings. This approach provides the ability to manage reconciliation accounts more efficiently and adapt to different scenarios1. References: * CyberArk Community - Associate reconcile account with a specific platform ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "173",
    "question": "dbparm.ini is the main configuration file for the Vault.",
    "options": [
      {
        "value": "A",
        "text": "True"
      },
      {
        "value": "B",
        "text": "False"
      }
    ],
    "explanation": "dbparm.ini is not the main configuration file for the Vault. It is one of the several configuration files that control the initial settings and method of operation of the Server. The main configuration file for the Vault is DBParm.ini, which contains the general parameters of the database, such as the Vault name, the Vault IP address, the Vault port, the encryption algorithm, the log retention, and the debug mode1. References: * DBParm.ini - CyberArk, section \"Main parameters\" ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "174",
    "question": "Which command generates a full backup of the Vault?",
    "options": [
      {
        "value": "A",
        "text": "PAReplicate.exe Vault.ini /LogonFromFile user.ini /FullBackup"
      },
      {
        "value": "B",
        "text": "PAPreBackup.exe C:\\PrivateArk\\Server\\Conf\\Vault.ini Backup/Asdf1234 /full"
      },
      {
        "value": "C",
        "text": "PARestore.exe PADR ini /LogonFromFile vault.ini /FullBackup"
      },
      {
        "value": "D",
        "text": "CAVaultManager.exe RecoverBackupFiles /BackupPoolName BkpSvr1"
      }
    ],
    "explanation": "The command PAReplicate.exe with the /FullBackup option is used to generate a full backup of the CyberArk Vault. This command requires the Vault configuration file (typically Vault.ini) and a credential file (specified with /LogonFromFile) that contains the user's encrypted logon credentials. The /FullBackup option indicates that a full backup of the Vault is to be performed, as opposed to an incremental backup1. References:  * CyberArk Docs: Install the Vault Backup Utility2 * CyberArk Knowledge Article: PAReplicate Configuration and Usage ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "175",
    "question": "You are onboarding 5,000 UNIX root accounts for rotation by the CPM. You discover that the CPM is unable to log in directly with the root account and will need to use a secondary account. How should this be configured to allow for password management using least privilege?",
    "options": [
      {
        "value": "A",
        "text": "Configure each CPM to use the correct logon account."
      },
      {
        "value": "B",
        "text": "Configure each CPM to use the correct reconcile account."
      },
      {
        "value": "C",
        "text": "Configure the UNIX platform to use the correct logon account."
      },
      {
        "value": "D",
        "text": "Configure the UNIX platform to use the correct reconcile account."
      }
    ],
    "explanation": "When onboarding a large number of UNIX root accounts for password rotation by the Central Policy Manager (CPM), and the CPM cannot log in directly with the root account, it is necessary to configure the UNIX platform to use a secondary logon account that has the appropriate privileges. This secondary account should have the minimum necessary permissions to perform password management tasks, adhering to the principle of least privilege1. By configuring the UNIX platform with the correct logon account, the CPM can use this account to manage the root accounts securely and efficiently. References: * CyberArk's official documentation on Least Privileges and Privileged Access Manager provides guidance on configuring on-demand privileges for UNIX environments, which includes setting up the correct logon account for tasks that require elevated privileges1. * Additional information on managing UNIX and Linux accounts, including the configuration of logon and reconcile accounts, can be found in the Unix plugin documentation for CyberArk ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "176",
    "question": "Can the 'Connect' button be used to initiate an SSH connection, as root, to a Unix system when SSH access for root is denied?",
    "options": [
      {
        "value": "A",
        "text": "Yes, when using the connect button, CyberArk uses the PMTerminal.exe process which bypasses the root SSH restriction."
      },
      {
        "value": "B",
        "text": "Yes, only if a logon account is associated with the root account and the user connects through the PSM-SSH connection component."
      },
      {
        "value": "C",
        "text": "Yes, if a logon account is associated with the root account."
      },
      {
        "value": "D",
        "text": "No, it is not possible."
      }
    ],
    "explanation": "The 'Connect' button is a feature of the PVWA that allows users to initiate a privileged session to a target system through PSM without revealing the account credentials. The 'Connect' button can be used to initiate an SSH connection, as root, to a Unix system when SSH access for root is denied, but only if a logon account is associated with the root account and the user connects through the PSMSSH connection component. A logon account is a linked account that contains the password required to log on to a remote machine in order to perform a task using the regular account. A common use case for using a logon account is managing root accounts on a Unix system. The best practice for Unix systems is to disallow the root user from logging in using SSH. However, SSH is what the PSM uses to sign in to a system to manage the password. To manage the root password without violating this practice, the PSM establishes the session with a non-root account and then SUs to root (the target account). This is done using a linked account called a logon account. The PSM-SSH connection component is a predefined connection component that enables users to connect to Unix systems through PSM using SSH. The PSM-SSH connection component supports the use of logon accounts to access root accounts on Unix systems1. The other options are not correct, because: * A. Yes, when using the connect button, CyberArk uses the PMTerminal.exe process which bypasses the root SSH restriction. This is not correct, because PMTerminal.exe is a process that is used by the PSM-RDP connection component, not the PSM-SSH connection component. PMTerminal.exe is a terminal emulator that enables users to connect to Windows systems through PSM using RDP. PMTerminal.exe does not bypass the root SSH restriction, but rather uses the credentials stored in the Vault to authenticate to the target system2. * C. Yes, if a logon account is associated with the root account. This is not correct, because a logon account alone is not sufficient to initiate an SSH connection, as root, to a Unix system when SSH access for root is denied. The user also needs to connect through the PSM-SSH connection component, which supports the use of logon accounts to access root accounts on Unix systems1. * D. No, it is not possible. This is not correct, because it is possible to initiate an SSH connection, as root, to a Unix system when SSH access for root is denied, as explained in option B. References: * 1: Logon Accounts for SSH and Telnet Connections * 2: Connect through PSM for SSH ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "177",
    "question": "To use PSM connections while in the PVWA, what are the minimum safe permissions a user or group will need?",
    "options": [
      {
        "value": "A",
        "text": "List Accounts, Use Accounts"
      },
      {
        "value": "B",
        "text": "List Accounts, Use Accounts, Retrieve Accounts"
      },
      {
        "value": "C",
        "text": "Use Accounts"
      },
      {
        "value": "D",
        "text": "List Accounts, Use Accounts, Retrieve Accounts, Access Safe without confirmation"
      }
    ],
    "explanation": "To use PSM connections within the PVWA, a user or group needs to have permissions that allow them to list and use accounts, as well as retrieve account details. These permissions ensure that the user can view the accounts within a safe, initiate sessions using those accounts, and retrieve the necessary credentials for authentication during the session initiation process1. References: * CyberArk's official documentation on Safe Settings and permissions required for each safe in CyberArk's Enterprise Password Vault (EPV) components provides detailed information on the default safe configuration and permissions1. * For more information on best practices for safe and safe member design, including the minimum permissions required for PSM connections, refer to CyberArk's best practices articles and study guides ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "178",
    "question": "Which change could CyberArk make to the REST API that could cause existing scripts to fail?",
    "options": [
      {
        "value": "A",
        "text": "adding optional parameters in the request"
      },
      {
        "value": "B",
        "text": "adding additional REST methods"
      },
      {
        "value": "C",
        "text": "removing parameters"
      },
      {
        "value": "D",
        "text": "returning additional values in the response"
      }
    ],
    "explanation": "Changes to the REST API that could cause existing scripts to fail include removing parameters. When parameters are removed from an API, scripts that rely on those parameters being present may no longer function correctly because they expect certain data to be available. This can lead to errors or unexpected behavior in the scripts that use the API1. References: * CyberArk Docs: REST APIs1 ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "179",
    "question": "You have been asked to turn off the time access restrictions for a safe. Where is this setting found?",
    "options": [
      {
        "value": "A",
        "text": "PrivateArk Client"
      },
      {
        "value": "B",
        "text": "RestAPI"
      },
      {
        "value": "C",
        "text": "PVWA"
      },
      {
        "value": "D",
        "text": "Vault"
      }
    ],
    "explanation": "The setting to turn off the time access restrictions for a safe is found in the Password Vault Web Access (PVWA). The PVWA provides a web interface through which users can manage safes, including setting and modifying various safe properties such as access restrictions. By accessing the safe settings in the PVWA, you can adjust the time access restrictions as required1. References: * CyberArk Docs: Safe Settings1 ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "180",
    "question": "Select the best practice for storing the Master CD.",
    "options": [
      {
        "value": "A",
        "text": "Copy the files to the Vault server and discard the CD"
      },
      {
        "value": "B",
        "text": "Copy the contents of the CD to a Hardware Security Module (HSM) and discard the CD"
      },
      {
        "value": "C",
        "text": "Store the CD in a secure location, such as a physical safe"
      },
      {
        "value": "D",
        "text": "Store the CD in a secure location, such as a physical safe, and copy the contents of the CD to a folder secured with NTFS permissions on the Vault"
      }
    ],
    "explanation": "The best practice for storing the Master CD is to store it in a secure location, such as a physical safe. The Master CD contains the server key, the public recovery key, and the private recovery key, which are essential for starting, operating, and recovering the Vault. These keys are sensitive and should be protected from unauthorized access, loss, or damage. Therefore, storing the CD in a physical safe ensures that the keys are kept in a secure location when not in use, and that they are available when needed. This is the recommended option by CyberArk1. The other options are not best practices and should be avoided, as they expose the keys to potential risks, such as theft, corruption, or deletion. Copying the files to the Vault server and discarding the CD is not secure, as it makes the keys accessible to anyone who can access the Vault server or compromise its security. Copying the contents of the CD to a Hardware Security Module (HSM) and discarding the CD is not feasible, as the HSM can only store the server key, not the recovery keys2. Storing the CD in a secure location, such as a physical safe, and copying the contents of the CD to a folder secured with NTFS permissions on the Vault is not necessary, as it creates redundant copies of the keys that may not be synchronized or updated. Moreover, NTFS permissions are not sufficient to protect the keys from malicious or accidental actions. References: * Server Keys - CyberArk, section \"Server Keys\" * Store the Server Key in an HSM - CyberArk, section \"Store the Server Key in an HSM\" ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "181",
    "question": "Which certificate type do you need to configure the vault for LDAP over SSL? ",
    "options": [
      {
        "value": "A",
        "text": "the CA Certificate that signed the certificate used by the External Directory"
      },
      {
        "value": "B",
        "text": "a CA signed Certificate for the Vault server"
      },
      {
        "value": "C",
        "text": "a CA signed Certificate for the PVWA server"
      },
      {
        "value": "D",
        "text": "a self-signed Certificate for the Vault"
      }
    ],
    "explanation": "To enable SSL-based encryption for LDAP integration, the Vault machine and the PVWA machine need to trust the certificate used by the External Directory. This can be achieved by importing the CA Certificate that signed the certificate used by the External Directory into the Windows certificate store on both the Vault and PVWA machines. This will facilitate an SSL connection between the Vault and the External Directory. References: Configure the Vault for LDAP, Configure LDAPS in CyberArk. What certificate I need to use? ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "182",
    "question": "As long as you are a member of the Vault Admins group, you can grant any permission on any safe that you have access to.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "Being a member of the Vault Admins group does not automatically grant you any permission on any safe that you have access to. The Vault Admins group is a predefined group that is created during the installation or upgrade of the vault. This group has the Vault Admin authorization, which allows its members to perform administrative tasks on the vault, such as managing users, groups, platforms, policies, and safes1. However, this authorization does not include any safe member authorizations, such as View, Retrieve, Use, or Manage Safe2. Therefore, to grant any permission on a safe, you need to be added as a safe member with the appropriate authorizations, either directly or through another group. The Vault Admins group can be added to safes with all safe member authorizations, but this is not done automatically for all safes. By default, this group is only added to a number of system safes, such as the Password Manager Safe, the PVWAConfig Safe, and the Notification Methods Safe3. For other safes, the Vault Admins group can be added manually by the safe owner or another user with the Manage Safe authorization4. References: * 1: Predefined users and groups, Predefined groups subsection * 2: [CyberArk Privileged Access Security Implementation Guide], Chapter 3: Managing Safes, Section: Safe Authorizations, Table 2-1: Safe Authorizations * 3: What default groups can be automatically added to Safes when they are created?  * 4: [CyberArk Privileged Access Security Administration Guide], Chapter 3: Managing Safes, Section: Adding Safe Members ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "183",
    "question": "Which of these accounts onboarding methods is considered proactive?",
    "options": [
      {
        "value": "A",
        "text": "Accounts Discovery"
      },
      {
        "value": "B",
        "text": "Detecting accounts with PTA"
      },
      {
        "value": "C",
        "text": "A Rest API integration with account provisioning software"
      },
      {
        "value": "D",
        "text": "A DNA scan"
      }
    ],
    "explanation": "A Rest API integration with account provisioning software is considered a proactive account onboarding method, because it enables the automatic creation and management of accounts in the Vault as soon as they are provisioned in the target systems. This way, the accounts are secured from the start and do not need to be discovered or onboarded manually later. A Rest API integration with account provisioning software can be achieved by using the CyberArk Accounts Feed REST API, which allows external applications to send account information to the Vault1. The other options are not proactive account onboarding methods, because they rely on the discovery of existing accounts that may have been exposed or compromised before being onboarded to the Vault. Accounts Discovery is a feature that enables the Vault to scan target systems and identify privileged accounts that are not managed by the Vault2. Detecting accounts with PTA is a feature that enables the Privileged Threat Analytics (PTA) component to detect and alert on suspicious account activities and credential thefts3. A DNA scan is a feature that enables the Discovery and Audit (DNA) tool to scan Windows and Unix machines and generate a report on the privileged accounts and vulnerabilities found4. References: * CyberArk Accounts Feed REST API - CyberArk, section \"CyberArk Accounts Feed REST API\" * Accounts Discovery - CyberArk, section \"Accounts Discovery\" * Detect and Respond to Privileged Account Threats - CyberArk, section \"Detect and Respond to Privileged Account Threats\" * CyberArk DNA - CyberArk, section \"CyberArk DNA\" ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "184",
    "question": "An auditor needs to login to the PSM in order to live monitor an active session. Which user ID is used to establish the RDP connection to the PSM server?",
    "options": [
      {
        "value": "A",
        "text": "PSMConnect"
      },
      {
        "value": "B",
        "text": "PSMMaster"
      },
      {
        "value": "C",
        "text": "PSMGwUser"
      },
      {
        "value": "D",
        "text": "PSMAdminConnect"
      }
    ],
    "explanation": "The PSMConnect user is a local user on the PSM server that is used to establish RDP connections to the PSM server. The PSMConnect user has the following permissions: Log on locally, Log on as a batch job, and Allow log on through Remote Desktop Services. The PSMConnect user is also a member of the local group PSMUsers, which has access to the PSM web console. The other user IDs are not used for RDP connections to the PSM server. The PSMMaster user is a local user on the PSM server that is used to run the PSM services. The PSMGwUser user is a local user on the PSM server that is used to run the PSM Gateway service. The PSMAdminConnect user is a local user on the PSM server that is used to connect to the PSM web console as an administrator. References: Privileged Session Manager, Defender - PAM, PSM for Web Console, Connect through PSM for SSH ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "185",
    "question": "Which Vault authorization does a user need to have assigned to able to generate the \"Entitlement Report\" from the reports page in PVWA? (Choose two.)",
    "options": [
      {
        "value": "A",
        "text": "Manage Users"
      },
      {
        "value": "B",
        "text": "Audit Users"
      },
      {
        "value": "C",
        "text": "Read Activity"
      },
      {
        "value": "D",
        "text": "View Entitlements"
      },
      {
        "value": "E",
        "text": "List Accounts"
      }
    ],
    "explanation": "D). View Entitlements: This authorization allows the user to view the entitlements, which is essential for generating reports that include access control and authorization levels on accounts. B). Audit Users: Having 'Audit Users' permission is crucial as it enables the user to perform auditrelated activities, which are typically part of generating entitlement reports12. These authorizations ensure that the user has the necessary permissions to access and compile the data required for the Entitlement Report within the CyberArk PVWA. ",
    "answer": [
      "B",
      "D"
    ]
  },
  {
    "number": "187",
    "question": "Which file must be edited on the Vault to configure it to send data to PTA?",
    "options": [
      {
        "value": "A",
        "text": "dbparm.ini"
      },
      {
        "value": "B",
        "text": "PARAgent.ini"
      },
      {
        "value": "C",
        "text": "my.ini"
      },
      {
        "value": "D",
        "text": "padr.ini"
      }
    ],
    "explanation": "To configure the CyberArk Vault to send data to Privileged Threat Analytics (PTA), you must edit the dbparm.ini file on the Vault. This file contains parameters that specify how the Vault should forward syslog events to PTA, ensuring that the Vault can send secured syslog data to PTA for analysis and threat detection1. References: * CyberArk Docs: Configure Vault Trusted Connection to PTA2 * Netenrich: CyberArk Vault via Syslog1 ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "188",
    "question": "In the Private Ark client, how do you add an LDAP group to a CyberArk group?",
    "options": [
      {
        "value": "A",
        "text": "Select Update on the CyberArk group, and then click Add > LDAP Group"
      },
      {
        "value": "B",
        "text": "Select Update on the LDAP Group, and then click Add > LDAP Group"
      },
      {
        "value": "C",
        "text": "Select Member Of on the CyberArk group, and then click Add > LDAP Group"
      },
      {
        "value": "D",
        "text": "Select Member Of on the LDAP group, and then click Add > LDAP Group"
      }
    ],
    "explanation": "To add an LDAP group to a CyberArk group, you need to use the Private Ark client and follow these steps1: * In the Users and Groups tree, select the CyberArk group that you want to add the LDAP group to. * In the Properties pane, click Member Of. * Click Add > LDAP Group. * In the LDAP Group dialog box, enter the name of the LDAP group and click OK. References: Add an LDAP group to a Vault group ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "189",
    "question": "Refer to the exhibit.  Why is user \"EMEALevel2Support\" unable to change the password for user \"Operator\"?",
    "options": [
      {
        "value": "A",
        "text": "EMEALevel2Support's hierarchy level is not the same or higher than Operator."
      },
      {
        "value": "B",
        "text": "EMEALevel2Support does not have the \"Manage Directory Mapping\" role."
      },
      {
        "value": "C",
        "text": "Operator can only be reset by the Master user."
      },
      {
        "value": "D",
        "text": "EMEALevel2Support does not have rights to reset passwords for other users."
      }
    ],
    "explanation": "The image description indicates that \"EMEALevel2Support\" has the following rights: Add/Update Users, Manage Server File Categories, Manage Directory Mapping, Backup All Files, Restore All Files. Since there is no mention of the right to reset passwords for other users, this suggests that \"EMEALevel2Support\" lacks the necessary permission to change the password for \"Operator\". ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "190",
    "question": "How much disk space do you need on a server to run a full replication with PAReplicate?",
    "options": [
      {
        "value": "A",
        "text": "500 GB"
      },
      {
        "value": "B",
        "text": "1 TB"
      },
      {
        "value": "C",
        "text": "same as disk size on Satellite Vault"
      },
      {
        "value": "D",
        "text": "at least the same disk size as the Primary Vault"
      }
    ],
    "explanation": "When running a full replication with PAReplicate, it is essential to have at least the same amount of disk space on the server as the disk size of the Primary Vault. This ensures that there is sufficient space to replicate all the data from the Primary Vault without any issues. The disk space should be equal to or larger than the total size of the data being replicated to accommodate the full backup1. References: * CyberArk Docs: Install the Vault Backup Utility ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "191",
    "question": "What is the configuration file used by the CPM scanner when scanning UNIX/Linux devices?",
    "options": [
      {
        "value": "A",
        "text": "UnixPrompts.ini"
      },
      {
        "value": "B",
        "text": "plink.exe"
      },
      {
        "value": "C",
        "text": "dbparm.ini"
      },
      {
        "value": "D",
        "text": "PVConfig.xml"
      }
    ],
    "explanation": "The configuration file used by the CPM scanner when scanning UNIX/Linux devices is UnixPrompts.ini. This file is located in the CPM scanner installation folder and can be customized according to the UNIX/Linux machine's specific configuration. The file contains parameters that define the prompts and paths for various commands and files used by the CPM scanner, such as login password, sudo password, sudo error, passwd file, group file, shadow file, and sudoers file. References: Configure the CPM Scanner, CPM Scanner parameters file (CACPMScanner.exe.config) ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "192",
    "question": "Which Automatic Remediation is configurable for a PTA detection of a \"Suspected Credential Theft\"?",
    "options": [
      {
        "value": "A",
        "text": "Add to Pending"
      },
      {
        "value": "B",
        "text": "Rotate Credentials"
      },
      {
        "value": "C",
        "text": "Reconcile Credentials"
      },
      {
        "value": "D",
        "text": "Disable Account"
      }
    ],
    "explanation": "For a Privileged Threat Analytics (PTA) detection of a \"Suspected Credential Theft,\" the automatic remediation that can be configured is Rotate Credentials. This remediation action is designed to automatically initiate password changes when PTA identifies a suspected credential threat, such as a credential theft event. By rotating the credentials, CyberArk ensures that the potentially compromised credentials are changed, thus mitigating the risk of unauthorized access1. References: * CyberArk's official documentation on configuring PTA remediations, which includes information on automatic password rotation for suspected credential threats2. * Additional details on the remediation actions that can be configured for different types of PTA detections, including Suspected Credential Theft1. ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "193",
    "question": "What is the purpose of the HeadStartlnterval setting m a platform?",
    "options": [
      {
        "value": "A",
        "text": "It determines how far in advance audit data is collected tor reports"
      },
      {
        "value": "B",
        "text": "It instructs the CPM to initiate the password change process X number of days before expiration."
      },
      {
        "value": "C",
        "text": "It instructs the AIM Provider to 'skip the cache' during the defined time period"
      },
      {
        "value": "D",
        "text": "It alerts users of upcoming password changes x number of days before expiration."
      }
    ],
    "explanation": "The purpose of the HeadStartInterval setting in a platform is to instruct the CPM to initiate the password change process X number of days before expiration. This setting is used when the platform has the One Time Password feature enabled, which means that the passwords are changed every time they are retrieved by a user. The HeadStartInterval setting defines the number of days before the password expires (according to the ExpirationPeriod parameter) that the CPM will start the password change process. This gives the CPM enough time to change the password before it becomes invalid, and ensures that the user will always receive a valid password when they request it1. The HeadStartInterval setting can be configured in the Platform Management settings for each platform that supports One Time Passwords. The default value is 0, which means that the CPM will start the password change process on the same day as the password expiration date1. The other options are not the purpose of the HeadStartInterval setting in a platform: * A. It determines how far in advance audit data is collected for reports. This option is not related to the HeadStartInterval setting, which does not affect the audit data collection or reporting. The audit data is collected by the Vault server and stored in the Audit database, and the reports are generated by the PVWA or the PrivateArk Client based on the audit data2.  * C. It instructs the AIM Provider to 'skip the cache' during the defined time period. This option is not related to the HeadStartInterval setting, which does not affect the AIM Provider or the cache mechanism. The AIM Provider is a component that enables applications to securely retrieve credentials from the Vault without requiring human intervention. The cache mechanism is a feature that allows the AIM Provider to store credentials locally for a limited time, in case of a temporary network failure or Vault unavailability3. * D. It alerts users of upcoming password changes x number of days before expiration. This option is not related to the HeadStartInterval setting, which does not alert users of anything. The HeadStartInterval setting only instructs the CPM to initiate the password change process, not to notify the users. The users * do not need to be aware of the password changes, as they are performed automatically by the CPM and do not affect the user experience1. References: * 1: Privileged Account Management, Min Validity Period subsection * 2: Reports and Audits * 3: Application Identity Manager ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "194",
    "question": "A Vault administrator have associated a logon account to one of their Unix root accounts in the vault. When attempting to verify the root account's password the Central Policy Manager (CPM) will:",
    "options": [
      {
        "value": "A",
        "text": "ignore the logon account and attempt to log in as root"
      },
      {
        "value": "B",
        "text": "prompt the end user with a dialog box asking for the login account to use"
      },
      {
        "value": "C",
        "text": "log in first with the logon account, then run the SU command to log in as root using the password in the Vault"
      },
      {
        "value": "D",
        "text": "none of these"
      }
    ],
    "explanation": "According to the web search results, when a Vault administrator has associated a logon account to one of their Unix root accounts in the vault, the CPM will log in first with the logon account, then run the SU command to log in as root using the password in the Vault1. This is a common use case for using a logon account, as the best practice for Unix systems is to disallow the root user from logging in using SSH, which is what the CPM uses to sign in to a system to manage the password2. The logon account can be defined on the target account level or on the platform level, making it available to all accounts associated with the platform2. The CPM can also use the logon account to initiate PSM sessions to the target machine3. ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "195",
    "question": "What does the minvalidity parameter on a platform policy determine?",
    "options": [
      {
        "value": "A",
        "text": "time between a password retrieval and the account becoming eligible for a password change"
      },
      {
        "value": "B",
        "text": "timeout for users signed into the PVWA as configured in the global settings"
      },
      {
        "value": "C",
        "text": "minimum amount of time that Just in Time access is valid"
      },
      {
        "value": "D",
        "text": "time in minutes before an empty safe will be automatically deleted"
      }
    ],
    "explanation": "The minvalidity parameter on a platform policy in CyberArk determines the minimum amount of time that must pass between the retrieval of a password and when the account becomes eligible for a password change. This parameter ensures that a user has a guaranteed period to use the password before it is changed again, providing stability and predictability in password management1. References: The information provided is based on general knowledge of CyberArk PAM best practices and the functionality of the minvalidity parameter as outlined in CyberArk's official documentation ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "196",
    "question": "Which built-in report from the reports page in PVWA displays the number of days until a password is due to expire?",
    "options": [
      {
        "value": "A",
        "text": "Privileged Accounts Inventory"
      },
      {
        "value": "B",
        "text": "Privileged Accounts Compliance Status"
      },
      {
        "value": "C",
        "text": "Activity Log"
      },
      {
        "value": "D",
        "text": "Privileged Accounts CPM Status"
      }
    ],
    "explanation": "The Privileged Accounts Inventory report in PVWA includes a column that displays the Age of the password, which indicates the number of days since the password was created1. This information can be used to determine how many days are left until a password is due to expire, based on the password policy's expiration settings. References: * CyberArk's official documentation on PVWA reports provides a list of available reports and their descriptions, including the Privileged Accounts Inventory report which contains details about password age and other relevant information1. ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "197",
    "question": "The Accounts Feed contains:",
    "options": [
      {
        "value": "A",
        "text": "Accounts that were discovered by CyberArk in the last 30 days"
      },
      {
        "value": "B",
        "text": "Accounts that were discovered by CyberArk that have not yet been onboarded"
      },
      {
        "value": "C",
        "text": "All accounts added to the vault in the last 30 days"
      },
      {
        "value": "D",
        "text": "All users added to CyberArk in the last 30 days"
      }
    ],
    "explanation": "The Accounts Feed is a feature of the CyberArk Privileged Access Security Solution that enables the discovery and provisioning of privileged accounts in the environment. The Accounts Feed contains the accounts that were discovered by CyberArk that have not yet been onboarded to the Vault. These accounts are displayed in the Pending Accounts page in the PVWA, where the user can view, analyze, and onboard them according to various criteria. The Accounts Feed helps the user to identify and manage the unmanaged privileged accounts that pose a security risk1. The other options are not correct, because: * A. Accounts that were discovered by CyberArk in the last 30 days. This is not correct, because the Accounts Feed does not contain all the accounts that were discovered by CyberArk in the last 30 days, but only the ones that have not yet been onboarded. The accounts that were already onboarded to the Vault are not part of the Accounts Feed, but are displayed in the Accounts page in the PVWA1. * C. All accounts added to the vault in the last 30 days. This is not correct, because the Accounts Feed does not contain the accounts that were added to the Vault, but the ones that are waiting to be onboarded. The accounts that were added to the Vault are not part of the Accounts Feed, but are displayed in the Accounts page in the PVWA1. * D. All users added to CyberArk in the last 30 days. This is not correct, because the Accounts Feed does not contain the users that were added to CyberArk, but the accounts that are waiting to be onboarded. The users that were added to CyberArk are not part of the Accounts Feed, but are displayed in the Users page in the PVWA1. References: * 1: Accounts Feed ",
    "answer": [
      "B"
    ]
  },
  {
    "number": "198",
    "question": "In your organization the \"click to connect\" button is not active by default. How can this feature be activated?",
    "options": [
      {
        "value": "A",
        "text": "Policies > Master Policy > Allow EPV transparent connections > Inactive"
      },
      {
        "value": "B",
        "text": "Policies > Master Policy > Session Management > Require privileged session monitoring and isolation > Add Exception"
      },
      {
        "value": "C",
        "text": "Policies > Master Policy > Allow EPV transparent connections > Active"
      },
      {
        "value": "D",
        "text": "Policies > Master Policy > Password Management"
      }
    ],
    "explanation": "The \"click to connect\" button is a feature that allows users to connect to target systems without  entering their credentials manually. It is also known as EPV transparent connections or PSM transparent connections. To activate this feature, you need to enable the Allow EPV transparent connections parameter in the Master Policy. This parameter determines whether users can use the \"click to connect\" button to initiate a privileged session from the PVWA. If the parameter is set to Active, the button is enabled and users can connect to target systems with one click. If the parameter is set to Inactive, the button is disabled and users need to copy the credentials and paste them in the target system login screen. References: Connect and configure - CyberArk, How to enable/disable Connect button in PVWA console - force.com ",
    "answer": [
      "C"
    ]
  },
  {
    "number": "199",
    "question": "You want to build a connector that connects to a website through the Web applications for PSM framework. Which default connector do you duplicate and modify?",
    "options": [
      {
        "value": "A",
        "text": "PSM-ChromeSample"
      },
      {
        "value": "B",
        "text": "PSM-WebForm"
      },
      {
        "value": "C",
        "text": "PSM-WebApp"
      },
      {
        "value": "D",
        "text": "PSM-WebAppSample"
      }
    ],
    "explanation": "When building a connector to connect to a website through the Web applications for PSM framework, you would duplicate and modify the default connector PSM-WebAppSample. This sample connector serves as a template that can be customized to fit the specific requirements of the web application you are targeting. It provides a starting point with predefined settings that can be adjusted to create a new, functional connector for the desired web application12. References: * CyberArk Docs - Web applications for PSM2 * CyberArk Docs - Configure PSM to connect to Web applications1 ",
    "answer": [
      "D"
    ]
  },
  {
    "number": "200",
    "question": "It is possible to leverage DNA to provide discovery functions that are not available with autodetection.",
    "options": [
      {
        "value": "A",
        "text": "TRUE"
      },
      {
        "value": "B",
        "text": "FALSE"
      }
    ],
    "explanation": "It is possible to leverage DNA to provide discovery functions that are not available with auto-  detection. Auto-detection is a feature that enables the CPM to automatically discover and onboard accounts on target systems that are associated with a specific platform. Auto-detection can be configured in the Platform Management settings for each platform that supports this functionality. However, autodetection has some limitations, such as requiring the CPM to have access to the target system, not supporting all platforms, and not providing comprehensive information about the accounts and their security risks1. DNA, on the other hand, is a standalone scanning tool that can discover and audit privileged accounts across the network, regardless of the platform or the CPM access. DNA can provide additional discovery functions, such as identifying machines vulnerable to Pass-the-Hash attacks, collecting reliable and comprehensive audit information, and generating reports and visual maps that evaluate the privileged account security status in the organization2. DNA can also be used before or independently of the CyberArk PAM solution, as it does not require agents to be installed on target systems2. References: * 1: Auto-detection * 2: CyberArk DNA Overview ",
    "answer": [
      "A"
    ]
  },
  {
    "number": "201",
    "question": "A user requested access to view a password secured by dual-control and is unsure who to contact to expedite the approval process. The Vault Admin has been asked to look at the account and identify who can approve their request. What is the correct location to identify users or groups who can approve?",
    "options": [
      {
        "value": "A",
        "text": "PVWA> Administration > Platform Configuration > Edit Platform > UI & Workflow > Dual Control> Approvers"
      },
      {
        "value": "B",
        "text": "PVWA> Policies > Access Control (Safes) > Safe Members > Workflow > Authorize Password Requests"
      },
      {
        "value": "C",
        "text": "PVWA> Account List > Edit > Show Advanced Settings > Dual Control > Direct Managers"
      },
      {
        "value": "D",
        "text": "PrivateArk > Admin Tools > Users and Groups > Auditors (Group Membership)"
      }
    ],
    "explanation": "In CyberArk's Privileged Access Management (PAM), the correct location to identify users or groups who can approve a dual-control request is within the Password Vault Web Access (PVWA). Specifically, you would navigate to the 'Policies' section, then to 'Access Control (Safes)', and within a safe, you would go to 'Safe Members'. Here, under the 'Workflow' tab, there is an option to 'Authorize Password Requests'. This is where the Vault Admin can identify which users or groups are authorized to approve requests for viewing passwords secured by dual-control. References: The information is based on the best practices and guidelines provided in the CyberArk Defender PAM course and learning resources, which include the official CyberArk documentation and study guides.  ",
    "answer": [
      "B"
    ]
  }
];
