import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { History, Star, Award } from 'lucide-react';
import axios from 'axios';

const UserDashboard = () => {
  const { user, fetchProfile } = useContext(AuthContext);

  const [attempts, setAttempts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loadingAttempts, setLoadingAttempts] = useState(true);

  useEffect(() => {
    if (fetchProfile) {
      fetchProfile();
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!user) return;
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const [attRes, revRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/attempts`, config),
          axios.get(`${import.meta.env.VITE_API_URL}/reviews/mine`, config).catch(() => ({ data: [] }))
        ]);
        setAttempts(attRes.data);
        setReviews(revRes.data);
      } catch (error) {
        console.error("Lỗi lấy lịch sử", error);
      } finally {
        setLoadingAttempts(false);
      }
    };
    fetchData();
  }, [user]);

  if (!user) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Đang tải...</div>;

  return (
    <div className="container" style={{ marginTop: '40px', marginBottom: '60px' }}>
      <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Bảng Điều Khiển Của Tôi</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div className="glass-panel" style={{ padding: '30px' }}>
          <h3>Tổng quan Hồ sơ</h3>
          <p style={{ marginTop: '15px', color: 'var(--text-muted)' }}>Tên: <span style={{ color: 'white' }}>{user.name}</span></p>
          <p style={{ color: 'var(--text-muted)' }}>Email: <span style={{ color: 'white' }}>{user.email}</span></p>
          <p style={{ color: 'var(--text-muted)' }}>Quyền hạn: <span style={{ color: 'var(--primary-color)', fontWeight: 'bold', textTransform: 'capitalize' }}>{user.role}</span></p>
          <p style={{ color: 'var(--text-muted)' }}>Cấp độ: <span style={{ color: 'white', fontWeight: 'bold' }}>{user.level || 1}</span></p>
        </div>
        
        <div className="glass-panel" style={{ padding: '30px' }}>
          <h3>Thống kê Học tập</h3>
          <p style={{ marginTop: '15px', color: 'var(--text-muted)' }}>Điểm EXP (Kinh nghiệm): <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>{user.exp || 0}</span></p>
          <p style={{ color: 'var(--text-muted)' }}>Số bài đã hoàn thành: <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{user.streak || 0} bài</span> 📝</p>
        </div>
        <div className="glass-panel" style={{ padding: '30px' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><History size={20} color="#3b82f6" /> Lịch sử luyện thi (QuizAttempt)</h3>
          
          <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '235px', overflowY: 'auto', paddingRight: '10px' }}>
            {loadingAttempts ? (
              <p style={{ color: 'var(--text-muted)' }}>Đang tải lịch sử...</p>
            ) : attempts.length === 0 ? (
              <div style={{ background: 'rgba(59,130,246,0.1)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(59,130,246,0.3)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Bạn chưa hoàn thành bài thi nào. Nộp bài ngay để ghi nhận vào Model QuizAttempt.</p>
              </div>
            ) : (
               attempts.slice().reverse().map(att => (
                 <div key={att._id} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
                   <p style={{ fontWeight: 'bold' }}>{att.quizId?.title || 'Bài thi đã xoá'}</p>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '5px' }}>
                     <span>Điểm số: <strong style={{ color: 'white' }}>{att.score}/{att.totalQuestions}</strong></span>
                     <span>Thời gian làm: <strong>{att.timeSpent}s</strong></span>
                   </div>
                 </div>
               ))
            )}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '30px' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Star size={20} color="#fbbf24" /> Lịch sử Đánh giá (Review)</h3>
          
          <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '235px', overflowY: 'auto', paddingRight: '10px' }}>
            {loadingAttempts ? (
              <p style={{ color: 'var(--text-muted)' }}>Đang tải lịch sử...</p>
            ) : reviews.length === 0 ? (
              <div style={{ background: 'rgba(251, 191, 36, 0.1)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Bạn chưa viết đánh giá nào. Tham gia Khoá học (Course) hoặc thi Quiz để có thể cập nhật nhận xét!</p>
              </div>
            ) : (
               reviews.slice().reverse().map(rev => (
                 <div key={rev._id} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #fbbf24' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                     <strong style={{ color: '#fbbf24' }}>{rev.targetType}</strong>
                     <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{rev.rating} sao</span>
                   </div>
                   <p style={{ color: 'white', fontSize: '0.9rem', fontStyle: 'italic' }}>"{rev.comment}"</p>
                 </div>
               ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default UserDashboard;
