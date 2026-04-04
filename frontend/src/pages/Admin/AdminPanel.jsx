import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { PlusCircle, Layers, CheckSquare, Trash2, RefreshCw, Edit, BookOpen, Award } from 'lucide-react';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const [quizzes, setQuizzes] = useState([]);
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [qRes, fRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/quizzes`),
        axios.get(`${import.meta.env.VITE_API_URL}/flashcards`),
      ]);
      setQuizzes(qRes.data);
      setDecks(fRes.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  if (!user) return <div style={{textAlign: 'center', marginTop: '50px'}}>Đang tải...</div>;

  const handleDeleteQuiz = async (id, title) => {
    if (!window.confirm(`Bạn chắc chắn muốn xoá Quiz "${title}" và toàn bộ câu hỏi bên trong?`)) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`${import.meta.env.VITE_API_URL}/quizzes/${id}`, config);
      setQuizzes(quizzes.filter(q => q._id !== id));
    } catch (error) {
      alert("Lỗi xoá: " + (error.response?.data?.message || error.message));
    }
  };

  const handleDeleteDeck = async (id, title) => {
    if (!window.confirm(`Bạn chắc chắn muốn xoá Bộ thẻ "${title}" và toàn bộ thẻ bên trong?`)) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`${import.meta.env.VITE_API_URL}/flashcards/${id}`, config);
      setDecks(decks.filter(d => d._id !== id));
    } catch (error) {
      alert("Lỗi xoá: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="container" style={{ marginTop: '40px', marginBottom: '60px' }}>
      <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Trang Tạo Nội Dung học</h2>
      
      {/* Khu vực Tạo mới */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '50px' }}>
        <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
          <CheckSquare size={48} style={{ color: 'var(--primary-color)', marginBottom: '15px' }} />
          <h3>Tạo Bài Thi Quiz</h3>
          <p style={{ color: 'var(--text-muted)', margin: '10px 0 20px 0' }}>Khởi tạo đề kiểm tra trắc nghiệm và biên soạn ngân hàng câu hỏi.</p>
          <Link to="/admin/quiz-editor" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', textDecoration: 'none' }}>
            <PlusCircle size={18} /> Tạo Quiz Ngay
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
          <Layers size={48} style={{ color: 'var(--primary-color)', marginBottom: '15px' }} />
          <h3>Tạo Bộ Flashcard</h3>
          <p style={{ color: 'var(--text-muted)', margin: '10px 0 20px 0' }}>Thiết kế thẻ ghi nhớ, nhập định nghĩa mặt trước và mặt sau.</p>
          <Link to="/admin/flashcard-editor" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', textDecoration: 'none' }}>
            <PlusCircle size={18} /> Soạn Flashcard
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
          <BookOpen size={48} style={{ color: '#8b5cf6', marginBottom: '15px' }} />
          <h3>Tạo Lộ Trình Khoá Học</h3>
          <p style={{ color: 'var(--text-muted)', margin: '10px 0 20px 0' }}>Gom nhóm Quizzes và Flashcards thành bộ khoá học (Course) hoàn chỉnh.</p>
          <Link to="/admin/course-editor" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)', textDecoration: 'none' }}>
            <PlusCircle size={18} /> Quản Lý Khoá Học
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
          <Award size={48} style={{ color: '#fbbf24', marginBottom: '15px' }} />
          <h3>Phát Hành Huy Hiệu</h3>
          <p style={{ color: 'var(--text-muted)', margin: '10px 0 20px 0' }}>Tạo huy hiệu (Achievement) khen thưởng người chơi trên Bảng Xếp Hạng.</p>
          <Link to="/admin/achievement-editor" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'linear-gradient(45deg, #fbbf24, #f59e0b)', textDecoration: 'none', color: '#000', fontWeight: 'bold' }}>
            <PlusCircle size={18} /> Tạo Nhãn Huy Hiệu
          </Link>
        </div>
      </div>
      
      {/* Danh sách Quản lý */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 className="title-gradient" style={{ fontSize: '2rem' }}>Quản Lý Bài Học Hiện Có</h2>
        <button onClick={fetchData} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', padding: '8px 16px' }}>
          <RefreshCw size={16} /> Làm mới
        </button>
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Đang tải danh sách...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          {/* Cột Quizzes */}
          <div>
            <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckSquare size={20} style={{ color: 'var(--primary-color)' }} /> Danh sách Quiz ({quizzes.length})
            </h3>
            {quizzes.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>Chưa có Quiz nào.</p>
            ) : (
              quizzes.map(q => (
                <div key={q._id} className="glass-panel" style={{ padding: '15px 20px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontWeight: 'bold', color: 'white' }}>{q.title}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{q.category || 'Chưa phân loại'}</p>
                  </div>
                  <button onClick={() => handleDeleteQuiz(q._id, q.title)} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444', borderRadius: '8px', padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444', fontSize: '0.85rem' }}>
                    <Trash2 size={16} /> Xoá
                  </button>
                </div>
              ))
            )}
          </div>
          
          {/* Cột Flashcards */}
          <div>
            <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={20} style={{ color: 'var(--primary-color)' }} /> Danh sách Flashcard ({decks.length})
            </h3>
            {decks.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>Chưa có Bộ thẻ nào.</p>
            ) : (
              decks.map(d => (
                <div key={d._id} className="glass-panel" style={{ padding: '15px 20px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontWeight: 'bold', color: 'white' }}>{d.title}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{d.description || 'Không có mô tả'}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <Link to={`/admin/flashcard-editor/${d._id}`} style={{ textDecoration: 'none', background: 'rgba(59,130,246,0.15)', border: '1px solid #3b82f6', borderRadius: '8px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '6px', color: '#3b82f6', fontSize: '0.85rem' }}>
                      <Edit size={16} /> Sửa
                    </Link>
                    <button onClick={() => handleDeleteDeck(d._id, d.title)} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444', borderRadius: '8px', padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444', fontSize: '0.85rem' }}>
                      <Trash2 size={16} /> Xoá
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminPanel;
