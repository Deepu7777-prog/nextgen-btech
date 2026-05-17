import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AppContext = createContext();

// Complete default syllabus for JNTU CSE (including AI/ML allied branches)
const DEFAULT_SUBJECTS = [
  // 1-1
  { id: 'sub-m1', semester: '1-1', name: 'Mathematics-I' },
  { id: 'sub-apc', semester: '1-1', name: 'Applied Physics/Chemistry' },
  { id: 'sub-pps', semester: '1-1', name: 'Programming for Problem Solving (C)' },
  { id: 'sub-bee', semester: '1-1', name: 'Basic Electrical Engineering' },
  { id: 'sub-ed', semester: '1-1', name: 'Engineering Drawing' },
  
  // 1-2
  { id: 'sub-m2', semester: '1-2', name: 'Mathematics-II' },
  { id: 'sub-ds', semester: '1-2', name: 'Data Structures' },
  { id: 'sub-dld', semester: '1-2', name: 'Digital Logic Design' },
  { id: 'sub-evs', semester: '1-2', name: 'Environmental Science' },
  { id: 'sub-oop', semester: '1-2', name: 'OOP (Java)' },
  
  // 2-1
  { id: 'sub-dm', semester: '2-1', name: 'Discrete Mathematics' },
  { id: 'sub-co', semester: '2-1', name: 'Computer Organization' },
  { id: 'sub-os', semester: '2-1', name: 'Operating Systems' },
  { id: 'sub-dbms', semester: '2-1', name: 'DBMS' },
  { id: 'sub-flat', semester: '2-1', name: 'FLAT' },
  
  // 2-2
  { id: 'sub-daa', semester: '2-2', name: 'DAA' },
  { id: 'sub-se', semester: '2-2', name: 'Software Engineering' },
  { id: 'sub-cn', semester: '2-2', name: 'Computer Networks' },
  { id: 'sub-pp', semester: '2-2', name: 'Python Programming' },
  { id: 'sub-wt', semester: '2-2', name: 'Web Technologies' },
  
  // 3-1
  { id: 'sub-cd', semester: '3-1', name: 'Compiler Design' },
  { id: 'sub-ml', semester: '3-1', name: 'Machine Learning' },
  { id: 'sub-dmng', semester: '3-1', name: 'Data Mining' },
  { id: 'sub-crypto', semester: '3-1', name: 'Cryptography' },
  { id: 'sub-ai', semester: '3-1', name: 'Artificial Intelligence' },
  
  // 3-2
  { id: 'sub-bd', semester: '3-2', name: 'Big Data' },
  { id: 'sub-cc', semester: '3-2', name: 'Cloud Computing' },
  { id: 'sub-iot', semester: '3-2', name: 'IoT' },
  { id: 'sub-dl', semester: '3-2', name: 'Deep Learning' },
  
  // 4-1
  { id: 'sub-bc', semester: '4-1', name: 'Blockchain' },
  { id: 'sub-do', semester: '4-1', name: 'DevOps' },
  { id: 'sub-ir', semester: '4-1', name: 'Information Retrieval' },
  
  // 4-2
  { id: 'sub-mp', semester: '4-2', name: 'Major Project' },
  { id: 'sub-intern', semester: '4-2', name: 'Internship' }
];

const DEFAULT_CHAPTERS = [
  // C Programming
  { id: 'ch-c1', subject_id: 'sub-pps', title: 'Chapter 1: Introduction to Programming & Algorithms', file_url: 'https://example.com/c-ch1.pdf', is_free: true, price: 0 },
  { id: 'ch-c2', subject_id: 'sub-pps', title: 'Chapter 2: Operators & Control Structures', file_url: 'https://example.com/c-ch2.pdf', is_free: false, price: 49 },
  { id: 'ch-c3', subject_id: 'sub-pps', title: 'Chapter 3: Arrays & String Operations', file_url: 'https://example.com/c-ch3.pdf', is_free: false, price: 49 },
  { id: 'ch-c4', subject_id: 'sub-pps', title: 'Chapter 4: Functions & Pointers', file_url: 'https://example.com/c-ch4.pdf', is_free: false, price: 49 },
  
  // Data Structures
  { id: 'ch-ds1', subject_id: 'sub-ds', title: 'Chapter 1: Basics of Data Structures & Analysis', file_url: 'https://example.com/ds-ch1.pdf', is_free: true, price: 0 },
  { id: 'ch-ds2', subject_id: 'sub-ds', title: 'Chapter 2: Linked Lists (Singly, Doubly, Circular)', file_url: 'https://example.com/ds-ch2.pdf', is_free: false, price: 59 },
  { id: 'ch-ds3', subject_id: 'sub-ds', title: 'Chapter 3: Stacks & Queues Implementations', file_url: 'https://example.com/ds-ch3.pdf', is_free: false, price: 59 },
  { id: 'ch-ds4', subject_id: 'sub-ds', title: 'Chapter 4: Trees, Traversals & Graph Algorithms', file_url: 'https://example.com/ds-ch4.pdf', is_free: false, price: 59 },

  // DBMS
  { id: 'ch-db1', subject_id: 'sub-dbms', title: 'Chapter 1: Introduction to DBMS & ER Modeling', file_url: 'https://example.com/dbms-ch1.pdf', is_free: true, price: 0 },
  { id: 'ch-db2', subject_id: 'sub-dbms', title: 'Chapter 2: Relational Model & SQL Queries', file_url: 'https://example.com/dbms-ch2.pdf', is_free: false, price: 69 },
  { id: 'ch-db3', subject_id: 'sub-dbms', title: 'Chapter 3: Database Normalization (1NF, 2NF, 3NF, BCNF)', file_url: 'https://example.com/dbms-ch3.pdf', is_free: false, price: 69 },
  
  // Java
  { id: 'ch-oop1', subject_id: 'sub-oop', title: 'Chapter 1: OOP Principles & Java Basics', file_url: 'https://example.com/java-ch1.pdf', is_free: true, price: 0 },
  { id: 'ch-oop2', subject_id: 'sub-oop', title: 'Chapter 2: Inheritance, Polymorphism & Interfaces', file_url: 'https://example.com/java-ch2.pdf', is_free: false, price: 49 },
  
  // ML
  { id: 'ch-ml1', subject_id: 'sub-ml', title: 'Chapter 1: Overview of Machine Learning & Preprocessing', file_url: 'https://example.com/ml-ch1.pdf', is_free: true, price: 0 },
  { id: 'ch-ml2', subject_id: 'sub-ml', title: 'Chapter 2: Regression & Classification Models', file_url: 'https://example.com/ml-ch2.pdf', is_free: false, price: 99 },
];

const DEFAULT_CONTENT = [
  // C Programming
  { id: 'con-c-t', subject_id: 'sub-pps', type: 'topics', text: '• Keywords & Identifiers\n• Operators and Expressions\n• Structure of a C Program\n• Conditional Statements (if-else, switch-case)\n• Loops (for, while, do-while)\n• Single and multi-dimensional arrays\n• String manipulation functions\n• Pointers & Dynamic Memory Allocation' },
  { id: 'con-c-p', subject_id: 'sub-pps', type: 'pyq', text: '• JNTU Nov 2024: Write a C program to check whether a given matrix is symmetric or not.\n• JNTU May 2024: Explain the difference between structures and unions with suitable examples.\n• JNTU Dec 2023: Write short notes on recursive functions. Discuss stack overflow.\n• JNTU Jun 2023: Define pointer. How is dynamic memory allocation done using malloc() and calloc()?' },
  { id: 'con-c-q', subject_id: 'sub-pps', type: 'questions', text: '1. What is an algorithm? What are the key characteristics of a good algorithm? (10 Marks)\n2. Explain different storage classes in C with lifetime and scope details. (8 Marks)\n3. Write a program to find the transpose of a 3x3 matrix. (6 Marks)\n4. Discuss parameter passing methods: Call by Value and Call by Reference with code snippets. (10 Marks)' },

  // Data Structures
  { id: 'con-ds-t', subject_id: 'sub-ds', type: 'topics', text: '• Time & Space Complexity (Big-O)\n• Singly, Doubly & Circular Linked Lists\n• Infix to Postfix Conversion using Stacks\n• Queues (Linear, Circular, Deque)\n• Binary Trees and Traversals (Pre, In, Post)\n• DFS & BFS Graph Traversals\n• Sorting (Quick, Merge, Heap)\n• Searching (Linear, Binary)' },
  { id: 'con-ds-p', subject_id: 'sub-ds', type: 'pyq', text: '• JNTU Nov 2024: Convert the following infix expression to postfix: (A + B) * C - (D - E) / F\n• JNTU May 2024: Write a C algorithm/function to delete a node from a singly linked list at a specified position.\n• JNTU Dec 2023: Explain Binary Search Tree insertion and deletion algorithms with a neat trace example.' },
  { id: 'con-ds-q', subject_id: 'sub-ds', type: 'questions', text: '1. Describe the Stack ADT. Write functions for push(), pop(), and peek() operations. (10 Marks)\n2. What is a doubly linked list? What are its advantages over singly linked list? (8 Marks)\n3. Explain BFS traversal algorithm with a graph example. (10 Marks)\n4. Trace the Quick Sort algorithm for the following array: [25, 15, 30, 5, 12, 18, 9] (10 Marks)' },

  // DBMS
  { id: 'con-db-t', subject_id: 'sub-dbms', type: 'topics', text: '• File System vs DBMS\n• Three-Schema Architecture\n• ER Diagram Notation & Constraints\n• Relational Algebra Operations\n• SQL DDL, DML, DCL queries\n• Normalization rules (1NF, 2NF, 3NF, BCNF)\n• ACID Properties & Schedules\n• Concurrency Control protocols' },
  { id: 'con-db-p', subject_id: 'sub-dbms', type: 'pyq', text: '• JNTU Nov 2024: Explain ACID properties with real-time transactional examples.\n• JNTU May 2024: State and explain 3NF and BCNF. Detail why BCNF is stronger.\n• JNTU Dec 2023: What are the key join operations in relational algebra? Detail natural join and outer joins.' },
  { id: 'con-db-q', subject_id: 'sub-dbms', type: 'questions', text: '1. Draw an ER diagram for a University Management System showing entities, attributes, and relationships. (12 Marks)\n2. Consider the schema R(A,B,C,D,E) and Functional Dependencies: F={A->B, B->C, C->D, D->E}. Identify the primary key and normalize to 3NF. (10 Marks)\n3. Write SQL queries for retrieving the second highest salary of an employee, and joining Department and Employee tables. (8 Marks)' }
];

const DEFAULT_PROJECTS = [
  { id: 'p1', title: 'AI-Powered Crop Yield Predictor', tech: 'Python / ML', desc: 'Predicts yield using random forest regression based on soil nutrients and rainfall inputs. Includes interactive dashboard.', price: 1999 },
  { id: 'p2', title: 'Secured Hospital EHR System', tech: 'Java / SQL', desc: 'Decentralized patient medical history manager using cryptography and Role-Based Access Controls. High security standard.', price: 2499 },
  { id: 'p3', title: 'Student Marketplace SPA App', tech: 'Web Tech (React)', desc: 'Clean Single Page App for campus trading, custom chat messaging integration, product uploads, and admin panel.', price: 1499 },
  { id: 'p4', title: 'CyberGuard Scam Detector', tech: 'Python / Web', desc: 'Uses advanced text processing and NLP classification models to evaluate potential scam messages or emails.', price: 1890 }
];

const DEFAULT_COURSES = [
  { 
    id: 'c1', 
    title: 'HTML & CSS Essentials', 
    roadmap: ['Introduction to HTML5 Semantic Tags', 'CSS Layouts (Flexbox & Grid)', 'Responsive Design & Media Queries', 'Custom Styling with CSS Variables', 'Deploying to Netlify / Vercel'],
    resources: [
      { name: 'MDN Web Docs - HTML/CSS', url: 'https://developer.mozilla.org/' },
      { name: 'CSS Tricks Complete Guides', url: 'https://css-tricks.com/' }
    ]
  },
  { 
    id: 'c2', 
    title: 'Python Core & Advanced', 
    roadmap: ['Variables & Data Structures (Lists, Dicts)', 'Functional Programming & Lambdas', 'OOPs: Classes, Inheritance, Polymorphism', 'File Handling & Custom Exception Classes', 'Intro to NumPy, Pandas & Data Visualization'],
    resources: [
      { name: 'Official Python Documentation', url: 'https://docs.python.org/3/' },
      { name: 'Kaggle Python Crash Course', url: 'https://www.kaggle.com/learn/python' }
    ]
  },
  { 
    id: 'c3', 
    title: 'Java OOPs & Backend Development', 
    roadmap: ['Java Basics & JDK/JRE setup', 'Classes, Encapsulation & Abstract Classes', 'Collection Framework (List, Map, Set)', 'Multithreading & Safe Concurrency', 'JDBC & Spring Boot Basics'],
    resources: [
      { name: 'Java Tpoint Tutorials', url: 'https://www.javatpoint.com/java-tutorial' },
      { name: 'Baeldung Spring Boot guides', url: 'https://www.baeldung.com/' }
    ]
  },
  { 
    id: 'c4', 
    title: 'Full-Stack Web Development', 
    roadmap: ['Modern ES6+ JavaScript concepts', 'React Framework (Spars, Hooks, Context)', 'Node.js & Express.js server creation', 'RESTful API Design & Database Integrations', 'State Management & Deployment'],
    resources: [
      { name: 'javascript.info - Modern JS', url: 'https://javascript.info/' },
      { name: 'Vite React Docs', url: 'https://vitejs.dev/' }
    ]
  }
];

const DEFAULT_CAREER = [
  { id: 'car1', title: 'Amazon AWS Software Engineer Intern', company: 'Amazon', link: 'https://www.amazon.jobs/en/teams/internships-for-students', type: 'Internship' },
  { id: 'car2', title: 'Microsoft University Student Program', company: 'Microsoft', link: 'https://careers.microsoft.com/students/us/en', type: 'Internship' },
  { id: 'car3', title: 'Google SWE Winter Internship 2026', company: 'Google', link: 'https://buildyourfor.google.com/programs/internships/', type: 'Internship' },
  { id: 'car4', title: 'GATE Overflow Prep Platform', company: 'GATE Prep', link: 'https://gateoverflow.in/', type: 'Prep Site' },
  { id: 'car5', title: 'GeeksforGeeks CSE Exam Prep', company: 'GFG', link: 'https://www.geeksforgeeks.org/gate-corner-gfg/', type: 'Prep Site' },
];

export const AppProvider = ({ children }) => {
  const [subjects, setSubjects] = useState(() => {
    const local = localStorage.getItem('nxt_subjects');
    return local ? JSON.parse(local) : DEFAULT_SUBJECTS;
  });

  const [chapters, setChapters] = useState(() => {
    const local = localStorage.getItem('nxt_chapters');
    return local ? JSON.parse(local) : DEFAULT_CHAPTERS;
  });

  const [content, setContent] = useState(() => {
    const local = localStorage.getItem('nxt_content');
    return local ? JSON.parse(local) : DEFAULT_CONTENT;
  });

  const [projects, setProjects] = useState(() => {
    const local = localStorage.getItem('nxt_projects');
    return local ? JSON.parse(local) : DEFAULT_PROJECTS;
  });

  const [courses] = useState(DEFAULT_COURSES);
  const [career] = useState(DEFAULT_CAREER);
  const [loading, setLoading] = useState(false);

  // Sync state to local storage to persist admin changes locally
  useEffect(() => {
    localStorage.setItem('nxt_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('nxt_chapters', JSON.stringify(chapters));
  }, [chapters]);

  useEffect(() => {
    localStorage.setItem('nxt_content', JSON.stringify(content));
  }, [content]);

  useEffect(() => {
    localStorage.setItem('nxt_projects', JSON.stringify(projects));
  }, [projects]);

  // Fetch from Supabase on mount if Supabase is configured
  useEffect(() => {
    const loadFromSupabase = async () => {
      if (!isSupabaseConfigured()) return;
      setLoading(true);
      try {
        // Subjects
        const { data: subData, error: subErr } = await supabase.from('subjects').select('*');
        if (!subErr && subData && subData.length > 0) {
          setSubjects(subData);
        }

        // Chapters
        const { data: chData, error: chErr } = await supabase.from('chapters').select('*');
        if (!chErr && chData && chData.length > 0) {
          setChapters(chData);
        }

        // Content
        const { data: conData, error: conErr } = await supabase.from('content').select('*');
        if (!conErr && conData && conData.length > 0) {
          setContent(conData);
        }
      } catch (err) {
        console.error("Failed to fetch from Supabase:", err);
      } finally {
        setLoading(false);
      }
    };

    loadFromSupabase();
  }, []);

  // Admin Actions (Syncing with Supabase + Local State)
  const addSubject = async (semester, name) => {
    const newSub = { id: `sub-${Date.now()}`, semester, name };
    
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('subjects').insert([{ semester, name }]).select();
      if (!error && data) {
        setSubjects(prev => [...prev, data[0]]);
        return data[0];
      }
    }
    
    setSubjects(prev => [...prev, newSub]);
    return newSub;
  };

  const addChapter = async (subject_id, title, file_url, is_free, price) => {
    const newCh = { 
      id: `ch-${Date.now()}`, 
      subject_id, 
      title, 
      file_url, 
      is_free: !!is_free, 
      price: Number(price) 
    };

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('chapters').insert([{ 
        subject_id, 
        title, 
        file_url, 
        is_free: !!is_free, 
        price: Number(price) 
      }]).select();
      
      if (!error && data) {
        setChapters(prev => [...prev, data[0]]);
        return data[0];
      }
    }

    setChapters(prev => [...prev, newCh]);
    return newCh;
  };

  const addContent = async (subject_id, type, text) => {
    const newCon = { id: `con-${Date.now()}`, subject_id, type, text };

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('content').insert([{ 
        subject_id, 
        type, 
        text 
      }]).select();
      
      if (!error && data) {
        setContent(prev => [...prev, data[0]]);
        return data[0];
      }
    }

    setContent(prev => [...prev, newCon]);
    return newCon;
  };

  const addProject = (title, tech, desc, price) => {
    const newProj = {
      id: `p-${Date.now()}`,
      title,
      tech,
      desc,
      price: Number(price)
    };
    setProjects(prev => [...prev, newProj]);
  };

  return (
    <AppContext.Provider value={{
      subjects,
      chapters,
      content,
      projects,
      courses,
      career,
      loading,
      addSubject,
      addChapter,
      addContent,
      addProject
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
