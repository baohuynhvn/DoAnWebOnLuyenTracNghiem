import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { Trophy, Medal, Crown, Star, Award } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [lbRes, achRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/users/leaderboard`),
          axios.get(`${import.meta.env.VITE_API_URL}/achievements`)
        ]);
        setLeaders(lbRes.data);
        setAchievements(achRes.data);
      } catch (error) {
        console.error("Lỗi lấy dữ liệu Leaderboard:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy size={24} style={{ color: '#fbbf24' }} />;
    if (index === 1) return <Medal size={24} style={{ color: '#94a3b8' }} />;
    if (index === 2) return <Award size={24} style={{ color: '#cd7f32' }} />;
    return <span style={{ color: 'var(--text-muted)', fontWeight: 'bold', width: '24px', textAlign: 'center', display: 'inline-block' }}>{index + 1}</span>;
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Đang tải bảng xếp hạng...</div>;

  return (
    <div className="container" style={{ marginTop: '40px', marginBottom: '60px', maxWidth: '1000px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🏆 Bảng Xếp Hạng</h2>
        <p style={{ color: 'var(--text-muted)' }}>Top học viên có điểm kinh nghiệm (EXP) cao nhất hệ thống</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', alignItems: 'start' }}>
        
        {/* Cột Trái: Bảng Xếp Hạng */}
        <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
          <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: 'var(--text-muted)' }}>
            <span>Thứ hạng</span>
            <span style={{ flex: 1, marginLeft: '40px' }}>Học viên</span>
            <span>EXP</span>
          </div>
          
          {leaders.length === 0 ? (
            <p style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>Chưa có dữ liệu xếp hạng.</p>
          ) : (
            leaders.map((user, index) => (
              <div key={user._id} style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '20px', borderTop: '1px solid var(--glass-border)',
                background: index === 0 ? 'rgba(251, 191, 36, 0.1)' : index === 1 ? 'rgba(156, 163, 175, 0.1)' : index === 2 ? 'rgba(180, 83, 9, 0.1)' : 'transparent'
              }}>
                <div style={{ width: '40px', display: 'flex', justifyContent: 'center' }}>
                  {getRankIcon(index)}
                </div>
                <div style={{ flex: 1, marginLeft: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontWeight: 'bold', color: 'white', fontSize: '1.1rem' }}>{user.name}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Chuỗi bài thi (Streak): {user.streak || 0}</p>
                  </div>
                </div>
                <div style={{ fontWeight: 'bold', color: '#fbbf24', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Star size={18} /> {user.exp || 0}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cột Phải: Bộ sưu tập Huy Hiệu */}
        <div className="glass-panel" style={{ padding: '25px' }}>
          <h3 style={{ color: '#fbbf24', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.3rem' }}>
            <Award size={24} /> Bí kíp Huy Hiệu
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px', lineHeight: '1.5' }}>Vượt qua các mốc rèn luyện bên dưới để tên bạn được vinh danh trên bảng xếp hạng cao hơn!</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {achievements.length === 0 ? (
              <p style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>Quản trị viên chưa cập nhật danh hiệu nào.</p>
            ) : (
              achievements.map((ach) => (
                <div key={ach._id} style={{ display: 'flex', gap: '15px', alignItems: 'center', padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
                  <img src={ach.iconUrl} alt={ach.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px', background: 'rgba(0,0,0,0.5)' }} />
                  <div>
                    <h4 style={{ color: '#fbbf24', fontSize: '1.05rem', marginBottom: '4px' }}>{ach.name}</h4>
                    <p style={{ color: 'white', fontSize: '0.85rem' }}>{ach.description}</p>
                    <div style={{ marginTop: '5px', display: 'inline-block', fontSize: '0.75rem', color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                       Điều kiện: {ach.kpiType === 'streak' ? `${ach.requiredKpi} lần nộp bài` : ach.kpiType === 'exp' ? `${ach.requiredKpi} EXP` : ach.requiredKpi}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Leaderboard;
