import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  LogOut, LayoutDashboard, User, BookOpen,
  BarChart3, Settings, Bell, Search, Zap,
  CheckCircle2, Clock, ChevronRight, Award, Star,
  AlertCircle, Target, TrendingUp, ShieldCheck, Flame,
  Mail, Lock, Globe, Shield, CreditCard, Code2, BookText,
  Camera, ShoppingCart, ArrowUpRight, Activity, Layers
} from "lucide-react";
import {
  LineChart, Line, ResponsiveContainer, Tooltip,
  XAxis, CartesianGrid, YAxis, Radar, RadarChart,
  PolarGrid, PolarAngleAxis, AreaChart, Area
} from 'recharts';
import "./UserDashboard.css";

/* ─────────────────────────── CART VIEW ─────────────────────────── */
const CartView = ({ userId, userData, onPurchaseSuccess }) => {
  const [items, setItems] = useState([]);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get(`http://localhost:8081/api/cart/items/${userId}`);
        setItems(res.data);
      } catch (err) { console.error(err); }
    };
    if (userId) fetchCart();
  }, [userId]);

  const handleRemoveItem = async (cartId) => {
    try {
      await axios.delete(`http://localhost:8081/api/cart/remove/${cartId}`);
      setItems(items.filter(item => item.id !== cartId));
    } catch (err) {
      console.error("Failed to remove item", err);
      alert("Could not remove item.");
    }
  };

 const handleCheckout = async () => {
  try {
    await axios.post(`http://localhost:8081/api/cart/checkout/${userId}`);
    alert("Payment Successful!");
    onPurchaseSuccess();
  } catch {
    alert("Checkout failed");
  }
};

  const Payment = ({ userId, amount, modules, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
};

 const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.id = "razorpay-sdk"; // Add an ID
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

const modules = items.map(item => item.moduleName);
const amount = items.reduce((acc, item) => acc + item.price, 0);

  const handlePayment = async () => {
    setLoading(true);
    setStatus("");

    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load");
      setLoading(false);
      return;
    }

    try {
      // ✅ STEP 1: Create Order
    const numericAmount = parseFloat(amount); 

  const orderRes = await axios.post(

    
    "http://localhost:8081/api/payment/create-order",
    {
      userId: userData?.id || userId,
      amount: Number(amount), // Send as a number, not a string
      modules: Array.isArray(modules) ? modules : []      // Ensure backend expects an Array/List<String>
    }
  );

      const { orderId, amount: backendAmount, currency } = orderRes.data;

      // ✅ STEP 2: Open Razorpay
      const options = {
        key: "rzp_test_SudWVUa28AvkcF",
        amount: backendAmount,
        currency,
        name: "InterviewIQ",
        description: "Module Purchase",
        order_id: orderId,

        handler: async function (response) {
          try {
            await axios.post(
              "http://localhost:8081/api/payment/verify",
              {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                userId,
                amount,
                modules,
              }
            );

            setStatus("✅ Payment Successful!");
            setLoading(false);
            onPurchaseSuccess && onPurchaseSuccess();

          } catch (err) {
            alert("Verification failed");
            setStatus("❌ Payment verification failed");
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setStatus("❌ Payment cancelled");
            setLoading(false);
          }
        },

        prefill: {
          name: localStorage.getItem("userName") || "User",
          email: localStorage.getItem("userEmail") || "test@gmail.com",
        },

        theme: {
          color: "#fbbf24",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
  console.error(err);
  alert("Order failed: " + (err.response?.data || err.message));
}
  };

  const total = items.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="cart-panel">
      {items.length === 0 ? (
        <div className="empty-state-block">
          <ShoppingCart size={36} strokeWidth={1} />
          <p>Your cart is empty</p>
          <span>Add modules from Interview Prep to get started</span>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item, i) => (
              <div key={i} className="cart-row">
                <div className="cart-row-left">
                  <span className="module-dot" />
                  <div>
                    <p className="cart-module-name">{item.moduleName.replace(/_/g, ' ')}</p>
                    <span className="cart-tag">Premium Module · One-time access</span>
                  </div>
                </div>
                <div className="cart-row-right">
                  <span className="cart-price">₹{item.price}</span>
                  <button className="btn-icon-danger" onClick={() => handleRemoveItem(item.id)} title="Remove">
                    <AlertCircle size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-footer">
            <div className="cart-total-row">
              <span>Order Total</span>
              <span className="cart-total-amount">₹{total}</span>
            </div>
            <button className="btn-cta" onClick={handlePayment}>
              <CreditCard size={16}  />
              Confirm & Pay
            </button>
          </div>
        </>
      )}
    </div>
  );
};

/* ────────────────────────── MAIN DASHBOARD ──────────────────────── */
const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isExamActive, setIsExamActive] = useState(false);
  const [examMode, setExamMode] = useState(false);
  const [examState, setExamState] = useState("landing"); 
  const [currentModule, setCurrentModule] = useState("");
  const [timeLeft, setTimeLeft] = useState(10800);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const navigate = useNavigate();

  const skillData = [
    { subject: 'Coding', A: 120 }, { subject: 'System Design', A: 98 },
    { subject: 'Database', A: 86 }, { subject: 'React', A: 99 },
    { subject: 'Soft Skills', A: 85 }, { subject: 'Logic', A: 110 },
  ];

  const [activityData, setActivityData] = useState([
    { day: 'Mon', score: 0, hours: 0 }, { day: 'Tue', score: 0, hours: 0 },
    { day: 'Wed', score: 0, hours: 0 }, { day: 'Thu', score: 0, hours: 0 },
    { day: 'Fri', score: 0, hours: 0 }, { day: 'Sat', score: 0, hours: 0 },
    { day: 'Sun', score: 0, hours: 0 }
  ]);

  const [stats, setStats] = useState({ successRate: 0, totalTests: 0, totalHours: 0 });

  const handleBioChange = (e) => setUserData({ ...userData, bio: e.target.value });
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setUserData({ ...userData, profilePicUrl: URL.createObjectURL(file) });
  };
  const syncToDatabase = async () => {
    setLoading(true);
    try {
      await axios.put(`http://localhost:8081/user/update/${userData.id}`, userData);
      alert("Profile synced successfully!");
    } catch (err) { alert("Sync failed!"); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!userData?.id) return;
      try {
        const response = await axios.get(`http://localhost:8081/api/analytics/${userData.id}`);
        if (response.data.chartData) setActivityData(response.data.chartData);
        if (response.data.summary) setStats(response.data.summary);
      } catch (err) { console.error("Analytics fetch failed", err); }
    };
    fetchAnalytics();
  }, [userData?.id]);

useEffect(() => {
  const fetchUserData = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser || !storedUser.id) {
        setLoading(false);
        navigate("/login"); 
        return;
      }

      const res = await axios.get(`http://localhost:8081/user/getby/${storedUser.id}`);
      setUserData(res.data);

    } catch (err) {
      console.error(err);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  fetchUserData();
}, []);

  useEffect(() => {
    const handleVisibility = () => { if (document.hidden) alert("Tab switch detected!"); };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    if (!isExamActive) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) { clearInterval(timer); alert("Time's up!"); setIsExamActive(false); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isExamActive]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  const handleStartExam = async (moduleName) => {
    try {
      const response = await axios.get(`http://localhost:8081/api/questions/module/${moduleName}`);
      if (response?.data?.length > 0) {
        setQuestions(response.data);
        setCurrentModule(moduleName);
        setExamMode(true); 
        setIsExamActive(true);
        setCurrentQIndex(0);
        setTimeLeft(10800);
      } else { alert("No questions found for this module."); }
    } catch (error) { alert("Server Error: Check backend connectivity."); }
  };

  const handlePurchaseSuccess = async () => {
    try {
      const res = await axios.get(`http://localhost:8081/user/getby/${userData.id}`);
      setUserData(res.data);
      setActiveTab("prep");
    } catch (err) { console.error("Failed to refresh user data", err); }
  };

  if (loading) return (
    <div className="app-loader">
      <div className="loader-ring" />
    </div>
  );
  
  /* ────────── MODULES LIST ────────── */
  const modules = [
    { key: "JAVA_FULL_STACK_DEVELOPER", label: "Java Full Stack", category: "Backend" },
    { key: "HTML_CSS", label: "HTML & CSS", category: "Frontend" },
    { key: "JAVASCRIPT", label: "JavaScript", category: "Frontend" },
    { key: "REACT_JS_DEVELOPER", label: "React.js", category: "Frontend" },
    { key: "MY_SQL_DEVELOPER", label: "MySQL", category: "Database" },
    { key: "JAVA_CORE_DEVELOPER", label: "Java Core", category: "Backend" },
    { key: "SPRINGBOOT", label: "Spring Boot", category: "Backend" },
    { key: "FRONTEND_DEVELOPER", label: "Frontend Dev", category: "Frontend" },
    { key: "BACKEND_DEVELOPER", label: "Backend Dev", category: "Backend" },
  ];

  const navItems = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard, group: "main" },
    { id: "prep", label: "Interview Prep", icon: BookOpen, group: "main" },
    { id: "cart", label: "Cart", icon: ShoppingCart, group: "main" },
    { id: "exam", label: "Exam Mode", icon: ShieldCheck, group: "main" },
    { id: "analytics", label: "Analytics", icon: BarChart3, group: "main" },
    { id: "profile", label: "Profile", icon: User, group: "account" },
    { id: "settings", label: "Settings", icon: Settings, group: "account" },
  ];


  if (examMode && questions.length > 0) {
  const currentQuestion = questions[currentQIndex];

  return (
    <div className="exam-fullscreen">
      
      {/* TOP BAR */}
      <div className="exam-topbar">
        <div>InterviewIQ</div>

        <div className="exam-title">
          {currentModule.replace(/_/g, " ")}
        </div>

        <div className="exam-timer">
          ⏱ {formatTime(timeLeft)}
        </div>

        <button
          onClick={() => {
            if (window.confirm("Submit Exam?")) {
              setExamMode(false);
              setActiveTab("dashboard");
            }
          }}
        >
          Submit
        </button>
      </div>

      {/* MAIN LAYOUT */}
      <div className="exam-container">

        {/* LEFT SIDEBAR */}
        <div className="exam-sidebar">

          <div className="question-box">
            <h3>Q {currentQIndex + 1}</h3>
            <p>{currentQuestion?.question}</p>
          </div>

          {/* QUESTION NUMBER GRID */}
          <div className="q-grid">
            {questions.map((q, i) => (
              <button
                key={i}
                onClick={() => setCurrentQIndex(i)}
                className={`q-btn 
                  ${i === currentQIndex ? "active" : ""} 
                  ${answers[i] ? "answered" : ""}`}
              >
                {i + 1}
              </button>
            ))}
          </div>

        </div>

        {/* RIGHT ANSWER AREA */}
        <div className="exam-main">

          <textarea
            value={answers[currentQIndex] || ""}
            onChange={(e) =>
              setAnswers({
                ...answers,
                [currentQIndex]: e.target.value,
              })
            }
            placeholder="Write your answer here..."
          />

          <div className="exam-nav">
            <button
              disabled={currentQIndex === 0}
              onClick={() => setCurrentQIndex((p) => p - 1)}
            >
              Previous
            </button>

            <button
              disabled={currentQIndex === questions.length - 1}
              onClick={() => setCurrentQIndex((p) => p + 1)}
            >
              Next
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

  /* ────────── MAIN UI ────────── */
  return (
    <div className="app-shell">
      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          Interview<span>IQ</span>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <p className="nav-section-label">Main</p>
            {navItems.filter(n => n.group === "main").map(n => (
              <button
                key={n.id}
                className={`nav-item ${activeTab === n.id ? 'nav-item--active' : ''}`}
                onClick={() => setActiveTab(n.id)}
              >
                <n.icon size={16} strokeWidth={1.8} />
                {n.label}
              </button>
            ))}
          </div>
          <div className="nav-section">
            <p className="nav-section-label">Account</p>
            {navItems.filter(n => n.group === "account").map(n => (
              <button
                key={n.id}
                className={`nav-item ${activeTab === n.id ? 'nav-item--active' : ''}`}
                onClick={() => setActiveTab(n.id)}
              >
                <n.icon size={16} strokeWidth={1.8} />
                {n.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-chip">
            <div className="user-avatar-sm">{userData?.name?.[0]}</div>
            <div className="user-chip-info">
              <span className="user-chip-name">{userData?.name}</span>
              <span className="user-chip-role">Candidate</span>
            </div>
          </div>
          <button className="btn-logout" onClick={handleLogout} title="Log Out">
            <LogOut size={15} />
          </button>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <div className="main-area">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-search">
            <Search size={15} strokeWidth={1.8} />
            <input type="text" placeholder="Search modules, topics..." />
          </div>
          <div className="topbar-right">
            <div className="streak-chip">
              <Flame size={14} />
              <span>7-day streak</span>
            </div>
            <button className="topbar-bell"><Bell size={16} strokeWidth={1.8} /></button>
          </div>
        </header>

        {/* Content */}
        <div className="content-area">

          {/* ── OVERVIEW TAB ── */}
          {activeTab === "dashboard" && (
            <div className="tab-page animate-in">
              <div className="page-heading">
                <div>
                  <h1 className="page-title">Good morning, {userData?.name?.split(' ')[0]}</h1>
                  <p className="page-subtitle">Here's what's happening with your prep today.</p>
                </div>
              </div>

              {/* KPI Row */}
              <div className="kpi-row">
                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-label">Success Rate</span>
                    <div className="kpi-icon kpi-icon--green"><Target size={14} /></div>
                  </div>
                  <div className="kpi-value">{stats.successRate}<span className="kpi-unit">%</span></div>
                  <div className="kpi-trend kpi-trend--up">
                    <ArrowUpRight size={12} /> +5% from last week
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-label">Mock Tests</span>
                    <div className="kpi-icon kpi-icon--blue"><Activity size={14} /></div>
                  </div>
                  <div className="kpi-value">{stats.totalTests}</div>
                  <div className="kpi-trend kpi-trend--neutral">Total completed</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-label">Hours Logged</span>
                    <div className="kpi-icon kpi-icon--amber"><Clock size={14} /></div>
                  </div>
                  <div className="kpi-value">{stats.totalHours}<span className="kpi-unit">h</span></div>
                  <div className="kpi-trend kpi-trend--neutral">Study time</div>
                </div>
                <div className="kpi-card kpi-card--highlight">
                  <div className="kpi-header">
                    <span className="kpi-label">Active Track</span>
                    <div className="kpi-icon kpi-icon--amber"><Layers size={14} /></div>
                  </div>
                  <div className="kpi-value kpi-value--sm">Spring Boot</div>
                  <div className="track-bar"><div className="track-fill" style={{ width: '65%' }} /></div>
                  <span className="track-pct">65% complete</span>
                </div>
              </div>

              {/* Charts Row */}
              <div className="charts-row">
                <div className="card card--stretch">
                  <div className="card-head">
                    <h3 className="card-title">Skill Proficiency</h3>
                    <span className="badge-live">Live</span>
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={skillData}>
                      <PolarGrid stroke="var(--border)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'var(--font-mono)' }} />
                      <Radar name="Skills" dataKey="A" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.15} strokeWidth={2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="card card--stretch">
                  <div className="card-head">
                    <h3 className="card-title">Achievements</h3>
                  </div>
                  <div className="achievements-grid">
                    <div className="achievement-item achievement-item--earned">
                      <div className="achievement-icon"><Award size={20} /></div>
                      <span>Fast Learner</span>
                    </div>
                    <div className="achievement-item achievement-item--earned">
                      <div className="achievement-icon achievement-icon--green"><ShieldCheck size={20} /></div>
                      <span>Top 1%</span>
                    </div>
                    <div className="achievement-item achievement-item--locked">
                      <div className="achievement-icon achievement-icon--locked"><Star size={20} /></div>
                      <span>Architect</span>
                    </div>
                  </div>

                  <div className="daily-challenge-card">
                    <div className="dc-label">Daily Challenge</div>
                    <div className="dc-title">Reverse Linked List</div>
                    <button className="btn-text-accent">Attempt now <ArrowUpRight size={13} /></button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── PREP TAB ── */}
          {activeTab === "prep" && (
            <div className="tab-page animate-in">
              <div className="page-heading">
                <div>
                  <h1 className="page-title">Interview Prep</h1>
                  <p className="page-subtitle">Select a module to begin your 3-hour proctored mock exam.</p>
                </div>
              </div>

              <div className="modules-grid">
                {modules.map(({ key, label, category }) => {
                  const isPaid = userData?.purchasedModules?.includes(key);
                  return (
                    <div key={key} className={`module-card ${isPaid ? 'module-card--unlocked' : ''}`}>
                      <div className="module-card-top">
                        <span className="module-category">{category}</span>
                        {isPaid && <span className="module-status-badge">Purchased</span>}
                      </div>
                      <h3 className="module-title">{label}</h3>
                      <p className="module-desc">3-hour proctored exam · Auto-evaluated · Certificate on pass</p>
                      {isPaid ? (
                        <button className="btn-primary module-btn" onClick={() => handleStartExam(key)}>
                          Start Exam
                          <ArrowUpRight size={14} />
                        </button>
                      ) : (
                        <button
                          className="btn-outline module-btn"
                          onClick={async () => {
                            if (!userData?.id) { alert("Please log in again."); return; }
                            try {
                              await axios.post(`http://localhost:8081/api/cart/add`, {
                                userId: userData.id,
                                moduleName: key,
                                price: 499.0
                              });
                              alert("Added to cart!");
                            } catch (err) {
                              alert("Failed: " + (err.response?.data || err.message));
                            }
                          }}
                        >
                          <ShoppingCart size={14} /> Add to Cart · ₹499
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

           {activeTab === "exam" && examState === "landing" && (
  <div className="exam-landing">

    <h1>Select Exam Role</h1>

    <div className="modules-grid">
      {modules.map((m) => (
        <div className="module-card" key={m.key}>
          <h3>{m.label}</h3>
          <p>{m.category}</p>

          <button
            onClick={() => handleStartExam(m.key)}
          >
            Start Exam
          </button>
        </div>
      ))}
    </div>

  </div>
)}

          {/* ── ANALYTICS TAB ── */}
          {activeTab === "analytics" && (
            <div className="tab-page animate-in">
              <div className="page-heading">
                <div>
                  <h1 className="page-title">Analytics</h1>
                  <p className="page-subtitle">Track your learning momentum and performance metrics.</p>
                </div>
              </div>

              <div className="card" style={{ marginBottom: '20px' }}>
                <div className="card-head">
                  <h3 className="card-title">Learning Momentum</h3>
                  <span className="text-muted" style={{ fontSize: '12px' }}>Past 7 days</span>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="hours" stroke="var(--accent)" fill="url(#colorHours)" strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="score" stroke="var(--red)" fill="transparent" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="kpi-row">
                <div className="kpi-card">
                  <span className="kpi-label">Success Rate</span>
                  <div className="kpi-value kpi-value--green">{stats.successRate}<span className="kpi-unit">%</span></div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-label">Mock Tests</span>
                  <div className="kpi-value kpi-value--amber">{stats.totalTests}</div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-label">Hours Logged</span>
                  <div className="kpi-value kpi-value--red">{stats.totalHours}<span className="kpi-unit">h</span></div>
                </div>
              </div>
            </div>
          )}

          {/* ── PROFILE TAB ── */}
          {activeTab === "profile" && (
            <div className="tab-page animate-in">
              <div className="page-heading">
                <h1 className="page-title">Profile</h1>
                <p className="page-subtitle">Manage your public identity and career information.</p>
              </div>

              {/* Profile Hero */}
              <div className="card profile-hero">
                <div className="profile-hero-left">
                  <div className="profile-avatar-wrap">
                    <img
                      src={userData?.profilePicUrl || `https://ui-avatars.com/api/?name=${userData?.name}&background=1a2540&color=4f8ef7&size=128`}
                      alt="Profile"
                    />
                    <label htmlFor="profile-upload" className="avatar-upload-btn" title="Change photo">
                      <Camera size={13} />
                    </label>
                    <input id="profile-upload" type="file" onChange={handleFileUpload} style={{ display: 'none' }} accept="image/*" />
                  </div>
                  <div className="profile-completeness">
                    <div className="completeness-bar">
                      <div className="completeness-fill" style={{ width: '55%' }} />
                    </div>
                    <span>55% profile complete</span>
                  </div>
                </div>
                <div className="profile-hero-info">
                  <h2 className="profile-name">{userData?.name}</h2>
                  <p className="profile-role"><Code2 size={14} /> Full Stack Developer · BSc CS</p>
                  <p className="profile-location"><Globe size={14} /> Mumbai, Maharashtra</p>
                  <p className="profile-email"><Mail size={14} /> {userData?.email}</p>
                </div>
                <div className="profile-score-card">
                  <span className="score-label-top">Employability Score</span>
                  <div className="score-big">35</div>
                  <span className="score-tier">Beginner</span>
                  <p className="score-note">Based on exam history & activity</p>
                </div>
              </div>

              {/* Profile Body */}
              <div className="profile-body">
                <div className="card">
                  <div className="card-head">
                    <h3 className="card-title">Professional Summary</h3>
                    <Settings size={14} className="text-muted" />
                  </div>
                  <textarea
                    className="summary-textarea"
                    placeholder="Write a brief professional summary — your goals, skills, and what makes you stand out..."
                    value={userData?.bio || ""}
                    onChange={handleBioChange}
                  />
                  <div className="card-footer">
                    <button className="btn-primary" onClick={syncToDatabase} disabled={loading}>
                      {loading ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </div>

                <div className="card">
                  <div className="card-head">
                    <h3 className="card-title">Public Profile URL</h3>
                  </div>
                  <div className="public-url-box">
                    <Globe size={14} />
                    <span>interviewiq.com/portfolio/{userData?.name?.replace(/\s/g, '').toLowerCase()}</span>
                  </div>
                  <button className="btn-outline" style={{ marginTop: '12px', width: '100%' }}>
                    Preview Public View <ArrowUpRight size={13} />
                  </button>
                </div>

                <div className="card">
                  <div className="card-head">
                    <h3 className="card-title">Resume</h3>
                    <span className="badge-verified">● Verified</span>
                  </div>
                  <div className="resume-file-row">
                    <BookText size={16} />
                    <span>my_technical_resume.pdf</span>
                  </div>
                  <button className="btn-outline" style={{ marginTop: '12px', width: '100%' }}>
                    <Zap size={13} /> Update Resume
                  </button>
                </div>

                <div className="card">
                  <div className="card-head">
                    <h3 className="card-title">Experience</h3>
                    <button className="btn-icon-add">+</button>
                  </div>
                  <p className="text-muted" style={{ fontSize: '13px' }}>Add your work experience, internships, or projects.</p>
                </div>
              </div>
            </div>
          )}

          {/* ── SETTINGS TAB ── */}
          {activeTab === "settings" && (
            <div className="tab-page animate-in">
              <div className="page-heading">
                <div>
                  <h1 className="page-title">Settings</h1>
                  <p className="page-subtitle">Manage your security, preferences, and exam configurations.</p>
                </div>
              </div>

              <div className="settings-layout">
                <div className="settings-col">
                  <div className="card">
                    <div className="card-head">
                      <Shield size={16} />
                      <h3 className="card-title">Security & Access</h3>
                    </div>
                    <div className="setting-row">
                      <div>
                        <p className="setting-title">Two-Factor Authentication</p>
                        <p className="setting-desc">Extra layer of protection on your account.</p>
                      </div>
                      <div className="toggle on" />
                    </div>
                    <div className="setting-row">
                      <div>
                        <p className="setting-title">Password</p>
                        <p className="setting-desc">Last changed 3 months ago</p>
                      </div>
                      <button className="btn-outline-xs">Update</button>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-head">
                      <Zap size={16} />
                      <h3 className="card-title">System Preferences</h3>
                    </div>
                    <div className="setting-row">
                      <div>
                        <p className="setting-title">Dark Mode</p>
                        <p className="setting-desc">Optimized for low-light environments.</p>
                      </div>
                      <div className="toggle on" />
                    </div>
                    <div className="setting-row">
                      <div>
                        <p className="setting-title">Automatic Sync</p>
                        <p className="setting-desc">Sync profile data every 5 minutes.</p>
                      </div>
                      <div className="toggle" />
                    </div>
                  </div>
                </div>

                <div className="settings-col">
                  <div className="card">
                    <div className="card-head">
                      <Flame size={16} />
                      <h3 className="card-title">Monk Mode</h3>
                    </div>
                    <div className="setting-field">
                      <label>Daily Coding Goal (Hours)</label>
                      <input type="number" defaultValue={8} className="field-input" />
                    </div>
                    <div className="setting-field">
                      <label>Focus Track</label>
                      <select className="field-input">
                        <option>Java & Spring Boot</option>
                        <option>DSA & Logic</option>
                        <option>System Design</option>
                      </select>
                    </div>
                    <button className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
                      Activate Monk Mode
                    </button>
                  </div>

                  <div className="card">
                    <div className="card-head">
                      <Bell size={16} />
                      <h3 className="card-title">Notifications</h3>
                    </div>
                    <div className="notif-list">
                      <div className="notif-row">
                        <CheckCircle2 size={14} color="var(--green)" />
                        <span>Email alerts for new coding challenges</span>
                      </div>
                      <div className="notif-row">
                        <CheckCircle2 size={14} color="var(--green)" />
                        <span>Desktop notifications for streak milestones</span>
                      </div>
                      <div className="notif-row">
                        <Clock size={14} color="var(--text-muted)" />
                        <span className="text-muted">Weekly performance report · Coming soon</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── CART TAB ── */}
          {activeTab === "cart" && (
            <div className="tab-page animate-in">
              <div className="page-heading">
                <div>
                  <h1 className="page-title">Cart</h1>
                  <p className="page-subtitle">Review and complete your module purchases.</p>
                </div>
              </div>
              <div className="cart-container">
                <CartView userId={userData?.id} userData={userData} onPurchaseSuccess={handlePurchaseSuccess} />
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;