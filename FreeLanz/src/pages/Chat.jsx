import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// DATA STATE INITIAL CHAT (100% SESUAI CODE ASLI)
// ==========================================
const initialChatData = {
    zelika: {
        name: "Zelika Lutfy",
        status: "Online",
        banner: "Request Accepted by Freelancer",
        hasProposal: true,
        proposalPrice: "12.54",
        dealStatus: "pending", 
        messages: [
            { type: "left", text: "Hi! I've reviewed your request for the custom branding package. Based on our discussion, I've put together a proposed quote for the initial phase.", time: "12.39" }
        ]
    },
    hailey: {
        name: "Hailey Alvarez",
        status: "Offline",
        banner: "Project Discussion",
        hasProposal: false,
        proposalPrice: "",
        dealStatus: "none",
        messages: [
            { type: "left", text: "Hello! Looking forward to starting our new web design layout this week.", time: "11.15" },
            { type: "right", text: "Awesome! I will prepare the assets first.", time: "11.20" }
        ]
    }
};

export default function ChatApp({ onChangePage, currentPage }) {
    const [chatData, setChatData] = useState(initialChatData);
    const [activeUser, setActiveUser] = useState('zelika');
    const [messageInput, setMessageInput] = useState('');
    const [showStatusDropup, setShowStatusDropup] = useState(false);
    const [counterPrice, setCounterPrice] = useState('');
    const [unreadCounts, setUnreadCounts] = useState({ zelika: 1, hailey: 0 });

    const chatContentRef = useRef(null);

    // FIX: Memuat Font Awesome secara dinamis agar ikon tidak jadi kotak-kotak
    useEffect(() => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
        document.head.appendChild(link);
        return () => {
            document.head.removeChild(link);
        };
    }, []);

    // Auto scroll ke bawah saat ada pesan baru atau perubahan status
    useEffect(() => {
        if (chatContentRef.current) {
            chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
        }
    }, [chatData, activeUser]);

    // Listener sinkronisasi antar Tab via LocalStorage (Fitur Bawaan Browser)
    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'shared_chat_msg' && e.newValue) {
                const data = JSON.parse(e.newValue);
                if (data.sender === 'zelika') {
                    setChatData(prev => ({
                        ...prev,
                        zelika: {
                            ...prev.zelika,
                            messages: [...prev.zelika.messages, { type: "left", text: data.text, time: data.time }]
                        }
                    }));
                }
            }
            if (e.key === 'shared_deal_status' && e.newValue) {
                const data = JSON.parse(e.newValue);
                setChatData(prev => ({
                    ...prev,
                    zelika: {
                        ...prev.zelika,
                        dealStatus: data.dealStatus,
                        proposalPrice: data.proposalPrice
                    }
                }));
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const broadcastDealStatus = (status, price) => {
        const payload = { dealStatus: status, proposalPrice: price };
        localStorage.setItem('shared_deal_status', JSON.stringify(payload));

        let stepNumber = 1;
        if (status === 'accepted') stepNumber = 1;
        else if (status === 'project_started') stepNumber = 2;
        else if (status === 'in_review') stepNumber = 3;
        else if (status === 'completed_success') stepNumber = 4;
        localStorage.setItem('projectStep', stepNumber);
    };

    const startProjectNow = () => {
        updateActiveUser({ dealStatus: 'project_started' });
        localStorage.setItem('projectStep', '2');
        broadcastDealStatus('project_started', chatData[activeUser].proposalPrice);
    };

    const toggleStatusMenu = () => {
        const status = chatData[activeUser].dealStatus;
        if (status === 'project_started' || status === 'in_review' || status === 'completed_success') {
            setShowStatusDropup(!showStatusDropup);
        } else if (status === 'accepted') {
            alert("Silakan klik tombol 'Start Project' pada kartu di atas terlebih dahulu untuk mulai mengelola status pekerjaan.");
        } else {
            alert("Selesaikan negosiasi harga (Accept deal) terlebih dahulu sebelum mengelola status project.");
        }
    };

    const switchChat = (userId) => {
        setActiveUser(userId);
        setUnreadCounts(prev => ({ ...prev, [userId]: 0 }));
    };

    const setProjectStatus = (newStatus) => {
        updateActiveUser({ dealStatus: newStatus });
        setShowStatusDropup(false);
        broadcastDealStatus(newStatus, chatData[activeUser].proposalPrice);
    };

    const sendMessage = () => {
        if (messageInput.trim() !== "") {
            const now = new Date();
            const timeString = `${now.getHours()}.${now.getMinutes().toString().padStart(2, '0')}`;
            
            const newMsg = { type: "right", text: messageInput, time: timeString };
            
            setChatData(prev => ({
                ...prev,
                [activeUser]: {
                    ...prev[activeUser],
                    messages: [...prev[activeUser].messages, newMsg]
                }
            }));

            if (activeUser === 'zelika') {
                const chatPayload = { sender: 'linata', text: messageInput, time: timeString };
                localStorage.setItem('shared_chat_msg', JSON.stringify(chatPayload));
            }

            setMessageInput('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };

    const changeToDeclineForm = () => {
        updateActiveUser({ dealStatus: 'declining' });
        broadcastDealStatus('declining', chatData[activeUser].proposalPrice);
    };

    const acceptDeal = () => {
        updateActiveUser({ dealStatus: 'accepted' });
        broadcastDealStatus('accepted', chatData[activeUser].proposalPrice);
    };

    const submitCounterOffer = () => {
        const price = counterPrice.trim();
        if (price !== "" && !isNaN(price)) {
            const now = new Date();
            const timeString = `${now.getHours()}.${now.getMinutes().toString().padStart(2, '0')}`;
            
            const newMsg = {
                type: "right",
                text: `I have proposed a new counter price adjustments of $${price} USD.`,
                time: timeString
            };

            setChatData(prev => ({
                ...prev,
                [activeUser]: {
                    ...prev[activeUser],
                    proposalPrice: price,
                    dealStatus: 'counter-sent',
                    messages: [...prev[activeUser].messages, newMsg]
                }
            }));
            broadcastDealStatus('counter-sent', price);
            setCounterPrice('');

            // Simulasi Balasan Otomatis Freelancer setelah 3 Detik
            setTimeout(() => {
                const responseTime = `${now.getHours()}.${(now.getMinutes() + 1).toString().padStart(2, '0')}`;
                const freelancerMsg = {
                    type: "left",
                    text: `Deal! I accept your counter offer of $${price} USD. Let's get to work!`,
                    time: responseTime
                };

                setChatData(prev => ({
                    ...prev,
                    [activeUser]: {
                        ...prev[activeUser],
                        dealStatus: 'accepted',
                        messages: [...prev[activeUser].messages, freelancerMsg]
                    }
                }));
                broadcastDealStatus('accepted', price);
            }, 3000);

        } else {
            alert("Please enter a valid price number.");
        }
    };

    const updateActiveUser = (fields) => {
        setChatData(prev => ({
            ...prev,
            [activeUser]: { ...prev[activeUser], ...fields }
        }));
    };

    const currentData = chatData[activeUser];
    const plusIconActive = ['project_started', 'in_review', 'completed_success', 'accepted'].includes(currentData.dealStatus);

    const getSidebarPreview = (userKey) => {
        const data = chatData[userKey];
        const status = data.dealStatus;
        if (status === 'accepted') return "Deal Agreed";
        if (status === 'counter-sent') return `Counter proposed: $${data.proposalPrice}`;
        if (status === 'project_started') return "Project Started";
        if (status === 'in_review') return "Status: In Review";
        if (status === 'completed_success') return "Project Completed";
        
        return data.messages[data.messages.length - 1]?.text || "";
    };

    return (
        <div className="freelanz-app-container">
            {/* ISOLASI CSS TOTAL MENGGUNAKAN SCOPE '.freelanz-app-container' */}
            <style>{`
                .freelanz-app-container {
                    background-color: #000066 !important;
                    color: white !important;
                    height: 100vh !important;
                    width: 100vw !important;
                    display: flex !important;
                    flex-direction: column !important;
                    overflow: hidden !important;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif !important;
                    position: fixed !important;
                    top: 0 !important;
                    left: 0 !important;
                    z-index: 999999 !important;
                }
                .freelanz-app-container * { 
                    box-sizing: border-box !important; 
                    margin: 0 !important; 
                    padding: 0 !important; 
                }
                .freelanz-app-container header { 
                    width: 100% !important; 
                    background-color: #000066 !important; 
                    height: 70px !important;
                }
                .freelanz-app-container .navbar { 
                    display: flex !important; 
                    justify-content: space-between !important; 
                    align-items: center !important; 
                    padding: 15px 5% !important; 
                    height: 100% !important;
                }
                .freelanz-app-container .logo { 
                    color: #ccff00 !important; 
                    font-size: 26px !important; 
                    font-weight: 900 !important; 
                    font-style: italic !important; 
                    letter-spacing: -1px !important; 
                }
                .freelanz-app-container .nav-links { 
                    display: flex !important; 
                    list-style: none !important; 
                    gap: 25px !important; 
                }
                .freelanz-app-container .nav-links a { 
                    text-decoration: none !important; 
                    color: white !important; 
                    font-size: 13px !important; 
                    font-weight: bold !important; 
                    transition: 0.3s !important; 
                }
                .freelanz-app-container .nav-links a.active { color: #ccff00 !important; }
                .freelanz-app-container .user-profile { 
                    display: flex !important; 
                    align-items: center !important; 
                    gap: 12px !important; 
                    font-size: 13px !important; 
                    font-weight: 600 !important; 
                    cursor: pointer !important; 
                }
                .freelanz-app-container .user-icon { 
                    width: 35px !important; 
                    height: 35px !important; 
                    background-color: #e0e0e0 !important; 
                    border-radius: 50% !important; 
                    border: 2px solid white !important; 
                    display: flex !important; 
                    align-items: center !important; 
                    justify-content: center !important; 
                    color: #333 !important; 
                    font-size: 18px !important; 
                }
                .freelanz-app-container .chat-container { 
                    display: flex !important; 
                    flex: 1 !important; 
                    overflow: hidden !important; 
                    background-color: #fff !important; 
                    height: calc(100vh - 70px) !important; 
                }
                .freelanz-app-container .sidebar { 
                    width: 320px !important; 
                    background-color: #ffffff !important; 
                    display: flex !important; 
                    flex-direction: column !important; 
                    border-right: 2px solid #e0e4ec !important; 
                    color: #333 !important; 
                    height: 100% !important;
                }
                .freelanz-app-container .sidebar-header { padding: 20px 20px 10px 20px !important; }
                .freelanz-app-container .sidebar-header h2 { 
                    font-size: 22px !important; 
                    font-weight: bold !important; 
                    color: #333 !important; 
                    text-align: left !important;
                }
                .freelanz-app-container .sidebar-search { padding: 0 20px 15px 20px !important; position: relative !important; }
                .freelanz-app-container .sidebar-search input { 
                    width: 100% !important; 
                    padding: 10px 15px 10px 35px !important; 
                    border-radius: 10px !important; 
                    border: 1px solid #e0e0e0 !important; 
                    background-color: #f9fbfd !important; 
                    font-size: 13px !important; 
                    outline: none !important; 
                    color: #333 !important; 
                }
                .freelanz-app-container .sidebar-search i { 
                    position: absolute !important; 
                    left: 32px !important; 
                    top: 12px !important; 
                    color: #aaa !important; 
                    font-size: 14px !important; 
                }
                .freelanz-app-container .chat-list { flex: 1 !important; overflow-y: auto !important; padding: 0 10px !important; }
                .freelanz-app-container .chat-item { 
                    padding: 15px !important; 
                    display: flex !important; 
                    align-items: center !important; 
                    gap: 12px !important; 
                    cursor: pointer !important; 
                    transition: 0.3s !important; 
                    border-radius: 15px !important; 
                    margin-bottom: 5px !important; 
                    background: transparent !important;
                }
                .freelanz-app-container .chat-item:hover { background-color: #f0f4f8 !important; }
                .freelanz-app-container .chat-item.active { background-color: #edf2f7 !important; }
                .freelanz-app-container .avatar-container { position: relative !important; width: 45px !important; height: 45px !important;}
                .freelanz-app-container .chat-avatar { width: 45px !important; height: 45px !important; border-radius: 50% !important; background: #e0e0e0 !important; }
                .freelanz-app-container .chat-avatar-mock { 
                    background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23000066"/><circle cx="50" cy="40" r="25" fill="%23ccff00"/><rect x="10" y="75" width="80" height="30" rx="10" fill="%2300008b"/></svg>') !important; 
                    background-size: cover !important; 
                }
                .freelanz-app-container .status-dot { 
                    width: 14px !important; 
                    height: 14px !important; 
                    background: #33cc33 !important; 
                    border-radius: 50% !important; 
                    position: absolute !important; 
                    bottom: 0px !important; 
                    right: 0px !important; 
                    border: 2px solid #fff !important; 
                    display: none !important; 
                }
                .freelanz-app-container .chat-item.online .status-dot { display: block !important; }
                .freelanz-app-container .chat-info { flex: 1 !important; overflow: hidden !important; text-align: left !important;}
                .freelanz-app-container .chat-info .name-row { 
                    display: flex !important; 
                    justify-content: space-between !important; 
                    margin-bottom: 4px !important; 
                    align-items: center !important;
                }
                .freelanz-app-container .chat-info .name { font-weight: bold !important; font-size: 14px !important; color: #000 !important; }
                .freelanz-app-container .chat-info .time { font-size: 11px !important; color: #777 !important; }
                .freelanz-app-container .chat-info .preview { font-size: 12px !important; color: #666 !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }
                .freelanz-app-container .unread-count { 
                    background: #ccff00 !important; 
                    color: black !important; 
                    font-size: 11px !important; 
                    font-weight: bold !important; 
                    width: 18px !important; 
                    height: 18px !important; 
                    border-radius: 50% !important; 
                    display: flex !important; 
                    align-items: center !important; 
                    justify-content: center !important; 
                    margin-left: 5px !important; 
                }
                .freelanz-app-container .chat-main { 
                    flex: 1 !important; 
                    display: flex !important; 
                    flex-direction: column !important; 
                    background-color: #f4f6f8 !important; 
                    position: relative !important; 
                    height: 100% !important;
                }
                .freelanz-app-container .chat-header { 
                    padding: 15px 30px !important; 
                    display: flex !important; 
                    align-items: center !important; 
                    justify-content: space-between !important; 
                    background-color: #f4f6f8 !important; 
                    border-bottom: 1px solid #e0e4ec !important; 
                    color: #000 !important; 
                    height: 70px !important;
                }
                .freelanz-app-container .current-user { display: flex !important; align-items: center !important; gap: 12px !important; }
                .freelanz-app-container .current-user .name { font-weight: bold !important; font-size: 18px !important; color: #000 !important; }
                .freelanz-app-container .current-user .status { 
                    font-size: 12px !important; 
                    color: #666 !important; 
                    display: flex !important; 
                    align-items: center !important; 
                    gap: 6px !important; 
                    margin-top: 2px !important; 
                }
                .freelanz-app-container .current-user .status span { width: 10px !important; height: 10px !important; border-radius: 50% !important; display: inline-block !important; }
                .freelanz-app-container .header-actions { display: flex !important; gap: 25px !important; color: #555 !important; cursor: pointer !important; font-size: 18px !important; }
                .freelanz-app-container .header-actions i:hover { color: #000 !important; }
                .freelanz-app-container .chat-content { 
                    flex: 1 !important; 
                    padding: 25px 40px !important; 
                    overflow-y: auto !important; 
                    display: flex !important; 
                    flex-direction: column !important; 
                    gap: 20px !important; 
                    height: calc(100% - 160px) !important;
                }
                .freelanz-app-container .banner { 
                    background: #000066 !important; 
                    padding: 12px 35px !important; 
                    border-radius: 25px !important; 
                    align-self: center !important; 
                    font-size: 13px !important; 
                    font-weight: 600 !important; 
                    color: white !important; 
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important; 
                    width: fit-content !important;
                }
                .freelanz-app-container .proposal-card { 
                    background: white !important; 
                    color: black !important; 
                    width: 360px !important; 
                    border-radius: 16px !important; 
                    overflow: hidden !important; 
                    text-align: center !important; 
                    margin: 10px auto !important; 
                    box-shadow: 0 4px 20px rgba(0,0,0,0.08) !important; 
                    border: 1px solid #e8ecef !important; 
                }
                .freelanz-app-container .proposal-header { padding: 15px !important; font-size: 11px !important; font-weight: bold !important; color: #888 !important; border-bottom: 1px solid #f0f2f5 !important; letter-spacing: 0.8px !important; text-transform: uppercase !important; }
                .freelanz-app-container .proposal-body { padding: 25px 20px !important; }
                .freelanz-app-container .proposal-body .label { font-size: 11px !important; font-weight: bold !important; color: #999 !important; letter-spacing: 0.5px !important; }
                .freelanz-app-container .price-container { display: flex !important; align-items: center !important; justify-content: center !important; gap: 5px !important; margin: 8px 0 !important; }
                .freelanz-app-container .price-sign { font-size: 34px !important; font-weight: 800 !important; color: #000 !important; }
                .freelanz-app-container .price { font-size: 34px !important; font-weight: 800 !important; color: #000 !important; }
                .freelanz-app-container .price-input { font-size: 24px !important; font-weight: bold !important; border: none !important; border-bottom: 2px solid #ccc !important; width: 140px !important; text-align: left !important; outline: none !important; padding: 2px !important; color: #000 !important;}
                .freelanz-app-container .currency { font-size: 11px !important; font-weight: bold !important; color: #aaa !important; }
                .freelanz-app-container .proposal-footer { display: flex !important; padding: 0 20px 20px 20px !important; gap: 15px !important; }
                .freelanz-app-container .proposal-footer button { flex: 1 !important; padding: 12px !important; border: none !important; font-weight: bold !important; cursor: pointer !important; border-radius: 8px !important; font-size: 13px !important; transition: 0.2s !important; }
                .freelanz-app-container .btn-decline { background: #000066 !important; color: white !important; }
                .freelanz-app-container .btn-accept { background: #ccff00 !important; color: black !important; font-weight: 800 !important; }
                .freelanz-app-container .btn-submit-counter { background: #ccff00 !important; color: black !important; width: 100% !important; font-weight: 800 !important; }
                .freelanz-app-container .status-dropdown-container { position: relative !important; display: inline-block !important; }
                
                /* FIX: Posisi dropup diperbaiki agar terlihat jelas */
                .freelanz-app-container .status-dropup-menu { 
                    display: none; 
                    position: absolute !important; 
                    bottom: 45px !important; 
                    left: 0 !important; 
                    background: #000033 !important; 
                    border: 1px solid rgba(255, 255, 255, 0.2) !important; 
                    border-radius: 8px !important; 
                    padding: 8px !important; 
                    box-shadow: 0 -4px 15px rgba(0,0,0,0.5) !important; 
                    z-index: 9999999 !important; 
                    flex-direction: column !important; 
                    gap: 8px !important; 
                    width: 140px !important; 
                }
                .freelanz-app-container .status-dropup-menu.show { display: flex !important; }
                .freelanz-app-container .btn-status-toggle { padding: 6px 12px !important; border-radius: 20px !important; font-size: 11px !important; font-weight: bold !important; border: none !important; cursor: pointer !important; text-align: center !important; width: 100% !important; }
                .freelanz-app-container .status-in-review { background: #ffcc00 !important; color: black !important; }
                .freelanz-app-container .status-completed { background: #33cc33 !important; color: white !important; }
                
                .freelanz-app-container .review-card { background: white !important; color: black !important; width: 360px !important; border-radius: 12px !important; overflow: hidden !important; margin: 10px auto !important; box-shadow: 0 4px 15px rgba(0,0,0,0.08) !important; }
                .freelanz-app-container .review-header { padding: 12px 20px !important; font-size: 11px !important; font-weight: bold !important; color: #666 !important; border-bottom: 1px solid #eee !important; text-transform: uppercase !important; }
                .freelanz-app-container .review-body { padding: 25px 20px !important; text-align: center !important; }
                .freelanz-app-container .review-body h4 { font-size: 15px !important; font-weight: 700 !important; margin-bottom: 5px !important; }
                .freelanz-app-container .review-body p { font-size: 12px !important; color: #666 !important; }
                .freelanz-app-container .review-footer { display: flex !important; padding: 0 20px 20px 20px !important; gap: 10px !important; }
                .freelanz-app-container .review-footer button { flex: 1 !important; padding: 10px !important; border: none !important; font-weight: bold !important; cursor: pointer !important; border-radius: 6px !important; font-size: 13px !important; }
                
                .freelanz-app-container .bubble { max-width: 45% !important; padding: 18px 22px !important; border-radius: 18px !important; font-size: 14px !important; line-height: 1.6 !important; position: relative !important; text-align: left !important;}
                .freelanz-app-container .bubble.left { background: linear-gradient(135deg, #0e0e66, #000044) !important; color: white !important; align-self: flex-start !important; border-bottom-left-radius: 4px !important; box-shadow: 0 2px 8px rgba(0,0,0,0.15) !important; }
                .freelanz-app-container .bubble.right { background: #e2e8f0 !important; color: black !important; align-self: flex-end !important; border-bottom-right-radius: 4px !important; }
                .freelanz-app-container .bubble .time { display: block !important; text-align: right !important; font-size: 11px !important; color: rgba(255,255,255,0.6) !important; margin-top: 10px !important; }
                .freelanz-app-container .bubble.right .time { color: #666 !important; }
                
                .freelanz-app-container .chat-input-area { 
                    padding: 15px 30px 25px 30px !important; 
                    background-color: #f4f6f8 !important; 
                    height: 90px !important;
                }
                .freelanz-app-container .input-wrapper { 
                    background: #000044 !important; 
                    display: flex !important; 
                    align-items: center !important; 
                    padding: 8px 10px 8px 20px !important; 
                    border-radius: 30px !important; 
                    gap: 15px !important; 
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important; 
                    height: 50px !important;
                }
                .freelanz-app-container .input-wrapper input { 
                    background: none !important; 
                    border: none !important; 
                    outline: none !important; 
                    color: white !important; 
                    flex: 1 !important; 
                    font-size: 14px !important; 
                }
                .freelanz-app-container .input-wrapper input::placeholder { color: #8892b0 !important; }
                .freelanz-app-container .input-actions { display: flex !important; gap: 18px !important; color: white !important; align-items: center !important; }
                .freelanz-app-container .input-actions i { cursor: pointer !important; font-size: 20px !important; opacity: 0.8 !important; }
                .freelanz-app-container .input-actions i:hover { opacity: 1 !important; }
                
                /* FIX: Dimensi container tombol kirim agar presisi */
                .freelanz-app-container .send-btn-container { 
                    background-color: #ccff00 !important; 
                    border-radius: 50% !important; 
                    display: flex !important; 
                    align-items: center !important; 
                    justify-content: center !important; 
                    cursor: pointer !important; 
                    transition: 0.2s !important; 
                    height: 36px !important; 
                    width: 36px !important;
                }
                .freelanz-app-container .send-btn-container:hover { background-color: #b3ff00 !important; }
                .freelanz-app-container .send-btn { 
                    color: #000044 !important; 
                    font-size: 14px !important; 
                    opacity: 1 !important; 
                    margin: 0 !important;
                    padding: 0 !important;
                }
                .freelanz-app-container .deal-status-card { background: white !important; color: black !important; width: 360px !important; padding: 25px !important; border-radius: 12px !important; text-align: center !important; margin: 10px auto !important; box-shadow: 0 4px 15px rgba(0,0,0,0.05) !important; }
                .freelanz-app-container .success-icon { background: #ccff00 !important; width: 40px !important; height: 40px !important; border-radius: 50% !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: 0 auto 15px !important; color: black !important; font-size: 18px !important; }
                .freelanz-app-container .deal-status-card h3 { font-size: 16px !important; font-weight: 800 !important; margin-bottom: 8px !important; }
                .freelanz-app-container .deal-status-card p { font-size: 12px !important; color: #666 !important; margin-bottom: 15px !important; }
                .freelanz-app-container .btn-start-project { background: #000066 !important; color: white !important; width: 100% !important; padding: 10px !important; border-radius: 6px !important; border: none !important; font-weight: bold !important; cursor: pointer !important; }
            `}</style>

            {/* --- NAVBAR --- */}
            <header>
                <nav className="navbar">
                    <div className="logo">FreeLanZ</div>
                    <ul className="nav-links">
                        <li>
                            <a 
                            href="#explore" 
                            className={currentPage === 'explore' ? 'active' : ''}
                            onClick={(e) => { e.preventDefault(); onChangePage?.('explore'); }}
                            >EXPLORE</a>
                        </li>
                        <li>
                            <a 
                            href="#chat" 
                            className={currentPage === 'chat' ? 'active' : ''}
                            onClick={(e) => { e.preventDefault(); onChangePage?.('chat'); }}
                            >CHAT</a>
                        </li>
                        <li>
                            <a 
                            href="#project" 
                            className={currentPage === 'project' ? 'active' : ''}
                            onClick={(e) => { e.preventDefault(); onChangePage?.('project'); }}
                            >PROJECT</a>
                        </li>
                    </ul>
                    <div className="user-profile">
                        <span>LINATA SATORO</span>
                        <div className="user-icon"><i className="fas fa-user"></i></div>
                    </div>
                </nav>
            </header>

            <div className="chat-container">
                {/* --- SIDEBAR MESSAGES --- */}
                <aside className="sidebar">
                    <div className="sidebar-header">
                        <h2>Messages</h2>
                    </div>
                    <div className="sidebar-search">
                        <i className="fas fa-search"></i>
                        <input type="text" placeholder="What are you looking for?" />
                    </div>
                    <div className="chat-list">
                        {Object.keys(chatData).map((userKey) => {
                            const user = chatData[userKey];
                            return (
                                <div 
                                    key={userKey}
                                    className={`chat-item ${activeUser === userKey ? 'active' : ''} ${user.status === 'Online' ? 'online' : ''}`}
                                    onClick={() => switchChat(userKey)}
                                >
                                    <div className="avatar-container">
                                        <div className="chat-avatar chat-avatar-mock"></div>
                                        <div className="status-dot"></div>
                                    </div>
                                    <div className="chat-info">
                                        <div className="name-row">
                                            <span className="name">{user.name}</span>
                                            <span className="time">{userKey === 'zelika' ? '2m ago' : '1h ago'}</span>
                                        </div>
                                        <p className="preview">{getSidebarPreview(userKey)}</p>
                                    </div>
                                    {unreadCounts[userKey] > 0 && (
                                        <div className="unread-count">{unreadCounts[userKey]}</div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </aside>

                {/* --- CHAT AREA --- */}
                <main className="chat-main">
                    <header className="chat-header">
                        <div className="current-user">
                            <div className="chat-avatar chat-avatar-mock" style={{ width: '40px', height: '40px' }}></div>
                            <div>
                                <div className="name">{currentData.name}</div>
                                <div className="status">
                                    <span style={{ background: currentData.status === 'Online' ? '#33cc33' : '#aaa' }}></span>
                                    {currentData.status}
                                </div>
                            </div>
                        </div>
                        <div className="header-actions">
                            <i className="fas fa-search"></i>
                            <i className="fas fa-ellipsis-v"></i>
                        </div>
                    </header>

                    <div className="chat-content" ref={chatContentRef}>
                        {currentData.banner && (
                            <div className="banner">{currentData.banner}</div>
                        )}

                        {currentData.hasProposal && (
                            <div id="transaction-area">
                                {currentData.dealStatus === 'pending' && (
                                    <div className="proposal-card">
                                        <div className="proposal-header">PRICE PROPOSAL</div>
                                        <div className="proposal-body">
                                            <div className="label">OFFER</div>
                                            <div className="price-container">
                                                <span className="price-sign">$</span>
                                                <span className="price">{currentData.proposalPrice}</span>
                                            </div>
                                            <div className="currency">USD</div>
                                        </div>
                                        <div className="proposal-footer">
                                            <button className="btn-decline" onClick={changeToDeclineForm}>Decline</button>
                                            <button className="btn-accept" onClick={acceptDeal}>Accept</button>
                                        </div>
                                    </div>
                                )}

                                {currentData.dealStatus === 'declining' && (
                                    <div className="proposal-card">
                                        <div className="proposal-header">NEW PRICE PROPOSAL</div>
                                        <div className="proposal-body">
                                            <div className="label">OFFER</div>
                                            <div className="price-container">
                                                <span className="price-sign" style={{ marginRight: '5px' }}>$</span>
                                                <input 
                                                    type="text" 
                                                    className="price-input" 
                                                    placeholder="Enter Price" 
                                                    autoFocus
                                                    value={counterPrice}
                                                    onChange={(e) => setCounterPrice(e.target.value)}
                                                />
                                            </div>
                                            <div className="currency">USD</div>
                                        </div>
                                        <div className="proposal-footer">
                                            <button className="btn-submit-counter" onClick={submitCounterOffer}>Submit New Offer</button>
                                        </div>
                                    </div>
                                )}

                                {currentData.dealStatus === 'counter-sent' && (
                                    <div className="deal-status-card" style={{ border: '1px solid #ccff00', background: '#000055', color: 'white' }}>
                                        <div className="success-icon" style={{ background: 'white', color: 'black' }}><i className="fas fa-paper-plane"></i></div>
                                        <h3>Counter Offer Sent!</h3>
                                        <p>Waiting for the freelancer to review your requested budget of <strong>$ {currentData.proposalPrice} USD</strong>.</p>
                                    </div>
                                )}

                                {currentData.dealStatus === 'accepted' && (
                                    <div className="deal-status-card">
                                        <div className="success-icon"><i className="fas fa-check"></i></div>
                                        <h3>The Price has been agreed.</h3>
                                        <p>You can now officially start the project and track milestones.</p>
                                        <button className="btn-start-project" onClick={startProjectNow}>Start Project</button>
                                    </div>
                                )}

                                {currentData.dealStatus === 'in_review' && (
                                    <div className="review-card">
                                        <div className="review-header">In Review</div>
                                        <div className="review-body">
                                            <h4>The freelancer has finished the work.</h4>
                                            <p>Please review it.</p>
                                        </div>
                                        <div className="review-footer">
                                            <button className="btn-decline" onClick={() => setProjectStatus('project_started')}>Decline</button>
                                            <button className="btn-accept" onClick={() => setProjectStatus('completed_success')}>Accept</button>
                                        </div>
                                    </div>
                                )}

                                {currentData.dealStatus === 'completed_success' && (
                                    <div className="deal-status-card">
                                        <div className="success-icon" style={{ background: '#33cc33', color: 'white' }}><i className="fas fa-trophy"></i></div>
                                        <h3>Project Completed!</h3>
                                        <p>The core deliverables have been fully accepted and processed successfully.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {currentData.messages.map((msg, index) => (
                            <div key={index} className={`bubble ${msg.type}`}>
                                {msg.text} <span className="time">{msg.time}</span>
                            </div>
                        ))}
                    </div>

                    {/* --- INPUT AREA --- */}
                    <div className="chat-input-area">
                        <div className="input-wrapper">
                            <div className="status-dropdown-container">
                                <i 
                                    className="fas fa-plus" 
                                    style={{ color: plusIconActive ? '#ccff00' : '#aaa', cursor: 'pointer' }} 
                                    onClick={toggleStatusMenu}
                                ></i>
                                <div className={`status-dropup-menu ${showStatusDropup ? 'show' : ''}`}>
                                    <button className="btn-status-toggle status-in-review" onClick={() => setProjectStatus('in_review')}>In Review</button>
                                    <button className="btn-status-toggle status-completed" onClick={() => setProjectStatus('completed_success')}>Completed</button>
                                </div>
                            </div>
                            
                            <input 
                                type="text" 
                                placeholder="Type a message..." 
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                            />
                            <div className="input-actions">
                                <i className="far fa-smile"></i>
                                <div className="send-btn-container" onClick={sendMessage}>
                                    <i className="fas fa-paper-plane send-btn"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}