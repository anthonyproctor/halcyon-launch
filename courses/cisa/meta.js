// CISA course: "Exception Noted" (book one; v2 rebuild, Nico Vaughn, 2026-12-20). Domains and task codes follow the
// ISACA CISA Examination Content Outline (effective August 2024), as printed in Appendix A of the
// ISACA Certification Exam Candidate Guide, version 1.26 (2026):
// https://www.isaca.org/-/media/files/isacadp/project/isaca/certification/exam-candidate-guides/2026/exam-candidate-guide.pdf
// and https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline (read 2026-10-11).
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.cisa=D.cisa||{};
C.full=C.full||[];C.ref=C.ref||[];C.mock=C.mock||[];C.cast=C.cast||[];
C.meta={
  DOMS:["Auditing Process","Governance and Management of IT","Acquisition and Implementation","Operations and Resilience","Protection of Information Assets"],
  TASKNAMES:{
    "1A1":"IS audit standards, guidelines, functions, and codes of ethics","1A2":"Types of audits, assessments, and reviews","1A3":"Risk-based audit planning","1A4":"Types of controls and considerations",
    "1B1":"Audit project management","1B2":"Audit testing and sampling methodology","1B3":"Audit evidence collection techniques","1B4":"Audit data analytics","1B5":"Reporting and communication techniques","1B6":"Quality assurance and improvement of the audit process",
    "2A1":"Laws, regulations, and industry standards","2A2":"Organizational structure, IT governance, and IT strategy","2A3":"IT policies, standards, procedures, and practices","2A4":"Enterprise architecture","2A5":"Enterprise risk management","2A6":"Privacy program and principles","2A7":"Data governance and classification",
    "2B1":"IT resource management","2B2":"IT vendor management","2B3":"IT performance monitoring and reporting","2B4":"Quality assurance and quality management of IT",
    "3A1":"Project governance and management","3A2":"Business case and feasibility analysis","3A3":"System development methodologies","3A4":"Control identification and design",
    "3B1":"System readiness and implementation testing","3B2":"Implementation configuration and release management","3B3":"System migration, infrastructure deployment, and data conversion","3B4":"Post-implementation review",
    "4A1":"IT components","4A2":"IT asset management","4A3":"Job scheduling and production process automation","4A4":"System interfaces","4A5":"Shadow IT and end-user computing","4A6":"Systems availability and capacity management","4A7":"Problem and incident management","4A8":"IT change, configuration, and patch management","4A9":"Operational log management","4A10":"IT service level management","4A11":"Database management",
    "4B1":"Business impact analysis","4B2":"System and operational resilience","4B3":"Data backup, storage, and restoration","4B4":"Business continuity plan","4B5":"Disaster recovery plans",
    "5A1":"Information asset security policies, frameworks, standards, and guidelines","5A2":"Physical and environmental controls","5A3":"Identity and access management","5A4":"Network and endpoint security","5A5":"Data loss prevention","5A6":"Data encryption","5A7":"Public key infrastructure","5A8":"Cloud and virtualized environments","5A9":"Mobile, wireless, and IoT devices",
    "5B1":"Security awareness training and programs","5B2":"Information system attack methods and techniques","5B3":"Security testing tools and techniques","5B4":"Security monitoring logs, tools, and techniques","5B5":"Security incident response management","5B6":"Evidence collection and forensics"
  },
  // Results page: the chapters that teach each task. Rebuilt 2026-12-20 for the v2 book (Nico Vaughn) from the bible's decision scene
  // tables, plus chapter 1's lesson (old chapter 1's sections moved whole). A chapter not written yet shows as "coming in chapter N".
  TASK_CHAPTERS:{"1A1":[1,7,9,12],"1A2":[2],"1A3":[1],"1A4":[1,12],"1B1":[1],"1B2":[2],"1B3":[1,5,7,9],"1B4":[1,2],"1B5":[1,3,12],"1B6":[2,12],"2A1":[1,7,8,9],"2A2":[3,9,10],"2A3":[3],"2A4":[4],"2A5":[3,8,9],"2A6":[4],"2A7":[4],"2B1":[4],"2B2":[4],"2B3":[3],"2B4":[4],"3A1":[5,10],"3A2":[5,10],"3A3":[5,10],"3A4":[5,10],"3B1":[5],"3B2":[6],"3B3":[6],"3B4":[6],"4A1":[9],"4A2":[7,9],"4A3":[6,11],"4A4":[8,11],"4A5":[8],"4A6":[8],"4A7":[1,8,12],"4A8":[6],"4A9":[1,7,8],"4A10":[8,11,12],"4A11":[2],"4B1":[10],"4B2":[10],"4B3":[6,12],"4B4":[10],"4B5":[10,12],"5A1":[3,10],"5A2":[4,5,11],"5A3":[3,4,7,10],"5A4":[9,11],"5A5":[8],"5A6":[11],"5A7":[11],"5A8":[9],"5A9":[2,7],"5B1":[4],"5B2":[9],"5B3":[9,12],"5B4":[11],"5B5":[1,11],"5B6":[1,7,12]},
  BASE_CAST:[
    ["Nico Vaughn","You. 28, the IT auditor in internal audit at Meridian Clearing, a Denver payments company. Grew up in Aspen, the housekeeper's son."],
    ["Harper Delaney","Nico's best friend since they were eight. A federal IT examiner on the exam that covers Meridian."],
    ["Sienna Brandt","Runs the night desk for Pellridge Data Services, the vendor that runs Meridian's nights."],
    ["Leonard Pratt","Meridian's director of internal audit, and Nico's boss."],
    ["Nkechi Obi","FBI special agent, Denver cyber squad."]
  ],
  FULL_CAST_EXTRA:[
    ["Gretchen Wynn","Meridian's chief financial officer."],
    ["Marisa Torres","Meridian's chief information officer."],
    ["Conrad Delaney","Harper's father, in Aspen. He paid for Nico's ski racing, and he calls Nico son."]
  ]
};
})();
