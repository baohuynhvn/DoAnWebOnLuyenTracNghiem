import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Award, Image as ImageIcon } from 'lucide-react';

const AchievementEditor = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [iconUrl, setIconUrl] = useState('');
  const [requiredKpi, setRequiredKpi] = useState(1);
  const [kpiType, setKpiType] = useState('streak'); 

  if (!user || user.role !== 'admin') return <div style={{textAlign: 'center', marginTop: '50px'}}>Quyền truy cập bị từ chối</div>;

  const handleCreateAchievement = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`${import.meta.env.VITE_API_URL}/achievements`, {
        name,
        description,
        iconUrl,
        requiredKpi: Number(requiredKpi),
        kpiType
      }, config);
      alert("Phát hành huy hiệu thành công!");
      navigate('/admin');
    } catch (error) {
      alert("Lỗi phát hành huy hiệu: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="container" style={{ marginTop: '40px', marginBottom: '80px', maxWidth: '700px' }}>
      <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <Award size={36} color="#fbbf24" /> Phát Hành Huy Hiệu Mới
      </h2>

      <form className="glass-panel" onSubmit={handleCreateAchievement} style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Xem trước Huy hiệu */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(251, 191, 36, 0.2)', border: '2px solid #fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: '15px' }}>
            {iconUrl ? <img src={iconUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImageIcon size={48} color="#fbbf24" />}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Preview Huy hiệu hiển thị thực tế</p>
        </div>

        <div>
           <label style={{ color: 'white', marginBottom: '8px', display: 'block', fontWeight: 'bold' }}>Tên Huy Hiệu (Danh hiệu)</label>
           <input type="text" className="input-field" value={name} onChange={(e) => setName(e.target.value)} required placeholder="VD: Học Giả Chăm Chỉ" />
        </div>
        
        <div>
           <label style={{ color: 'white', marginBottom: '8px', display: 'block', fontWeight: 'bold' }}>Đường dẫn Biểu tượng (Icon URL)</label>
           <input type="text" className="input-field" value={iconUrl} onChange={(e) => setIconUrl(e.target.value)} required placeholder="VD: https://i.imgur.com/vH9jS2l.png" />
           <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Nhập đường link trực tiếp tới một ảnh định dạng .PNG hoặc .JPG (Tốt nhất là hình vuông trong suốt).</p>
        </div>

        <div>
           <label style={{ color: 'white', marginBottom: '8px', display: 'block', fontWeight: 'bold' }}>Thông điệp Vinh danh</label>
           <textarea className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} rows="3" required placeholder="VD: Tặng cho người kiên trì kỷ luật học tập ngày đêm..." />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '8px', border: '1px dashed #fbbf24' }}>
          <div>
            <label style={{ color: 'white', marginBottom: '8px', display: 'block', fontWeight: 'bold' }}>Chỉ số vượt ải (KPI)</label>
            <input type="number" min="1" className="input-field" value={requiredKpi} onChange={(e) => setRequiredKpi(e.target.value)} required />
          </div>
          <div>
            <label style={{ color: 'white', marginBottom: '8px', display: 'block', fontWeight: 'bold' }}>Loại điều kiện KPI</label>
            <select className="input-field" value={kpiType} onChange={(e) => setKpiType(e.target.value)}>
              <option value="streak">Chuỗi bài làm (Streak)</option>
              <option value="exp">Tổng điểm EXP đã đạt</option>
              <option value="courses_completed">Số Khoá học hoàn thành</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '10px', background: 'linear-gradient(45deg, #fbbf24, #f59e0b)', color: '#000', fontWeight: 'bold' }}>
          Đưa Vào Hệ Thống (Phát Hành)
        </button>
      </form>
    </div>
  );
};
export default AchievementEditor;
