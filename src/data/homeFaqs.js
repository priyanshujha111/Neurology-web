// Home page FAQs. Each item is { question, answer }.
// This one list feeds BOTH the visible FAQ accordion on the Home page and the FAQPage JSON-LD
// (src/data/homeSchema.js), so the on-page text and the structured data always match.
// Questions must stay unique: FaqSection uses them as React keys.
// The Courses page keeps its own general list (src/data/faqs/neurology/general.js).

export const homeFaqs = [
  {
    question: "What's the difference between the Fellowship, PG Diploma and Certificate in Neurology?",
    answer:
      'The Certificate in Neurology is a foundational, entry-level credential. The PG Diploma in Clinical Neurology builds on that with structured clinical skill-development. The Fellowship in Neurology is the most advanced of the three, offering in-depth, case-based training across stroke, epilepsy, headache, movement disorders and neuromuscular disease for doctors seeking specialist-level expertise.',
  },
  {
    question: 'Can I do a neurology course online while still working as a doctor?',
    answer:
      "Yes. MGA's neurology courses are fully online and self-paced, built specifically for practising doctors who can't pause clinical work to study. Live and recorded sessions, case-based modules, and EEG/EMG interpretation training are all accessible around your existing schedule rather than requiring you to relocate or take leave.",
  },
  {
    question: "Who is eligible to enroll in MGA's neurology courses?",
    answer:
      'Doctors holding an NMC-recognized degree (MBBS, MD, MS, DGO, DCH, DNB, DM, MCh), an AYUSH degree (BAMS, BHMS, BUMS), or a Dental degree (BDS, MDS) are eligible. Eligibility can vary slightly by program level, so check the specific course page before enrolling.',
  },
  {
    question: 'Is the CPD and ACTD accreditation for these neurology courses recognized internationally?',
    answer:
      "Yes. MGA's neurology courses are CPD accredited and ACTD-aligned, two internationally recognized continuing-education standards used to validate professional training hours and skill-development credentials for practising doctors across multiple countries, not just within India.",
  },
  {
    question: 'How much does an online neurology course cost compared to a hospital-based fellowship?',
    answer:
      "MGA's Certificate in Neurology is priced at ₹20,000, while the PG Diploma and Fellowship are ₹50,000 each. Hospital- and university-based fellowship programs in clinical neurology typically cost between INR 2–10 lakhs, making structured online options a significantly lower-cost route to specialized neurology training.",
  },
  {
    question: 'Does the Fellowship in Neurology include EEG and EMG training?',
    answer:
      'Yes. The Fellowship includes practical training in EEG and EMG/NCV interpretation alongside stroke protocols, taught through case-based neurology scenarios rather than theory alone, so you leave with applied skills you can use directly in clinical decision-making.',
  },
  {
    question: 'How long does it take to complete a neurology certificate, diploma or fellowship online?',
    answer:
      'Course duration varies by program level, with the Certificate being the shortest and the Fellowship the most extensive given its depth of case-based and practical training. Because all three are self-paced and online, actual completion time depends on how much time you can dedicate each week.',
  },
  {
    question: 'Does an online neurology certification count toward DM Neurology or NEET PG admissions?',
    answer:
      'No. These are professional skill-development and CPD/ACTD-accredited continuing-education courses, not a substitute for a government PG degree or NEET-based PG residency such as DM or DNB Neurology. Some doctors take shorter clinical training programs like these specifically to strengthen a future DM Neurology or international licensing application, rather than to replace one.',
  },
  {
    question: 'Is a neurology certificate or fellowship course worth it for career growth?',
    answer:
      "For working doctors who want structured neurology skill-development without leaving clinical practice, these courses add credentialed, case-based expertise in high-demand areas like stroke and epilepsy care. India's low neurologist-to-patient ratio has increased interest in both formal fellowships and shorter, flexible neurology courses that let doctors build subspecialty skills part-time.",
  },
  {
    question: 'What is the best online neurology course for MBBS and MD doctors?',
    answer:
      'The right choice depends on your starting point and goals: the Certificate suits doctors wanting a foundational credential, the PG Diploma suits those wanting applied clinical skills, and the Fellowship suits doctors aiming for the deepest, specialist-level case-based training in stroke, epilepsy, headache and movement disorders.',
  },
]

export default homeFaqs
