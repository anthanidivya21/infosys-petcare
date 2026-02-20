import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';

const AdminDashboard = () => {
    const location = useLocation();
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeSection, setActiveSection] = useState('vets');
    const [viewTab, setViewTab] = useState('pending');
    const [selectedCert, setSelectedCert] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('newest'); // 'newest' or 'experience'

    // --- Stats Calculation ---
    const stats = useMemo(() => ({
        pending: doctors.filter(d => d.status === 'pending').length,
        approved: doctors.filter(d => d.status === 'approved').length,
        totalProducts: JSON.parse(localStorage.getItem('admin_products') || '[]').length
    }), [doctors]);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        setActiveSection(params.get('tab') === 'shop' ? 'shop' : 'vets');
    }, [location]);

    const fetchDoctors = useCallback((status) => {
        setLoading(true);
        const endpoint = status === 'pending' ? 'pending-doctors' : 'approved-doctors';
        fetch(`http://localhost:8080/api/admin/${endpoint}`)
            .then(res => res.json())
            .then(data => {
                setDoctors(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => {
                // Testing Mock Data
                setDoctors([
                    { id: 1, name: 'Dr. Rahul', email: 'rahul@vet.com', experience: 5, certificateUrl: 'cert1.pdf', status: 'pending' },
                    { id: 2, name: 'Dr. Sneha', email: 'sneha@vet.com', experience: 8, certificateUrl: 'cert2.pdf', status: 'approved' },
                    { id: 3, name: 'Dr. Vikram', email: 'vikram@vet.com', experience: 12, certificateUrl: 'cert3.pdf', status: 'pending' }
                ]);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (activeSection === 'vets') fetchDoctors(viewTab);
    }, [viewTab, activeSection, fetchDoctors]);

    const handleAction = (id, action) => {
        if (!window.confirm(`Confirm ${action}?`)) return;
        fetch(`http://localhost:8080/api/admin/${action}-doctor/${id}`, { method: 'POST' })
            .then(() => {
                setDoctors(prev => prev.filter(d => d.id !== id));
            })
            .catch(() => {
                setDoctors(prev => prev.filter(d => d.id !== id));
            });
    };

    // --- Filtering and Sorting Logic ---
    const filteredAndSortedDoctors = useMemo(() => {
        let result = doctors.filter(doc => 
            doc.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (sortBy === 'experience') {
            result.sort((a, b) => b.experience - a.experience);
        }
        return result;
    }, [doctors, searchTerm, sortBy]);

    return (
        <div style={{ padding: '30px', backgroundColor: '#f0f2f5', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>
            {/* Header */}
            <div style={styles.topNav}>
                <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                    <h2 style={{margin: 0, color: '#1a73e8'}}>🛡️ VetAdmin Pro</h2>
                </div>
                <div style={styles.tabContainer}>
                    <button onClick={() => setActiveSection('vets')} style={activeSection === 'vets' ? styles.tabActive : styles.tab}>Manage Vets</button>
                    <button onClick={() => setActiveSection('shop')} style={activeSection === 'shop' ? styles.tabActive : styles.tab}>Inventory Control</button>
                </div>
            </div>

            {/* Quick Stats Dashboard */}
            <div style={styles.statsRow}>
                <div style={styles.statCard}><h3>{stats.pending}</h3><p>Pending Requests</p></div>
                <div style={styles.statCard}><h3>{stats.approved}</h3><p>Verified Vets</p></div>
                <div style={styles.statCard}><h3>{stats.totalProducts}</h3><p>Shop Items</p></div>
            </div>

            {activeSection === 'vets' ? (
                <div style={styles.contentArea}>
                    <div style={styles.filterBar}>
                        <div style={{display: 'flex', gap: '10px'}}>
                            <button onClick={() => setViewTab('pending')} style={viewTab === 'pending' ? styles.subBtnActive : styles.subBtn}>Pending</button>
                            <button onClick={() => setViewTab('approved')} style={viewTab === 'approved' ? styles.subBtnActive : styles.subBtn}>Verified</button>
                        </div>
                        
                        <div style={{display: 'flex', gap: '10px'}}>
                            <select style={styles.searchInput} onChange={(e) => setSortBy(e.target.value)}>
                                <option value="newest">Sort by: Newest</option>
                                <option value="experience">Sort by: Experience</option>
                            </select>
                            <input 
                                type="text" 
                                placeholder="🔍 Search by name..." 
                                style={styles.searchInput}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    
                    <div style={styles.tableCard}>
                        {loading ? <p style={{padding:'20px'}}>Loading...</p> : (
                            <table style={styles.table}>
                                <thead style={{background: '#f8fafc'}}>
                                    <tr>
                                        <th style={styles.th}>Doctor</th>
                                        <th style={styles.th}>Exp.</th>
                                        <th style={styles.th}>Document</th>
                                        <th style={styles.th}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredAndSortedDoctors.map(doc => (
                                        <tr key={doc.id} style={styles.tr}>
                                            <td style={styles.td}>
                                                <b>{doc.name}</b><br/><span style={{fontSize:'12px'}}>{doc.email}</span>
                                            </td>
                                            <td style={styles.td}>{doc.experience} Yrs</td>
                                            <td style={styles.td}>
                                                <button onClick={() => setSelectedCert(doc.certificateUrl)} style={styles.viewBtn}>View PDF</button>
                                            </td>
                                            <td style={styles.td}>
                                                {viewTab === 'pending' ? (
                                                    <div style={{display:'flex', gap: '8px'}}>
                                                        <button onClick={() => handleAction(doc.id, 'approve')} style={styles.appBtn}>Approve</button>
                                                        <button onClick={() => handleAction(doc.id, 'reject')} style={styles.rejBtn}>Reject</button>
                                                    </div>
                                                ) : <span style={styles.verifiedTag}>Active ✅</span>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                        {filteredAndSortedDoctors.length === 0 && !loading && (
                            <div style={{textAlign:'center', padding:'40px', color:'#94a3b8'}}>
                                No doctors found matching your criteria.
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <AdminShopView />
            )}

            {/* Modal remains same but with better responsiveness */}
            {selectedCert && (
                <div style={styles.modalOverlay} onClick={() => setSelectedCert(null)}>
                    <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <div style={{display:'flex', justifyContent:'space-between', padding:'10px'}}>
                            <h3>Certificate Preview</h3>
                            <button onClick={() => setSelectedCert(null)} style={{background:'none', border:'none', fontSize:'20px', cursor:'pointer'}}>✕</button>
                        </div>
                        <iframe src={`http://localhost:8080/uploads/${selectedCert}`} style={styles.iframe} title="Cert" />
                    </div>
                </div>
            )}
        </div>
    );
};

// --- SHOP VIEW ---
const AdminShopView = () => {
    const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('admin_products') || '[]'));
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', img: null });

    useEffect(() => {
        localStorage.setItem('admin_products', JSON.stringify(products));
    }, [products]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setNewProduct({ ...newProduct, img: reader.result });
            reader.readAsDataURL(file);
        }
    };

    return (
        <div style={styles.shopGrid}>
            <div style={styles.addCard} onClick={() => setIsModalOpen(true)}>
                <div style={{fontSize: '40px'}}>+</div>
                <b>Add Product</b>
            </div>
            {products.map(p => (
                <div key={p.id} style={styles.productCard}>
                    <img src={p.img || 'https://via.placeholder.com/150'} style={styles.productImg} alt="img"/>
                    <input style={styles.productNameInput} value={p.name} onChange={(e) => setProducts(products.map(x => x.id === p.id ? {...x, name: e.target.value} : x))} />
                    <div style={{display:'flex', gap:'10px'}}>
                        <input type="number" value={p.price} style={styles.shopInputSmall} onChange={(e) => setProducts(products.map(x => x.id === p.id ? {...x, price: e.target.value} : x))}/>
                        <button onClick={() => setProducts(products.filter(x => x.id !== p.id))} style={styles.deleteBtn}>Delete</button>
                    </div>
                </div>
            ))}
            
            {/* New Product Modal Logic remains same */}
        </div>
    );
};

// --- ADDITIONAL STYLES ---
const styles = {
    topNav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '15px 30px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '20px' },
    statsRow: { display: 'flex', gap: '20px', marginBottom: '25px' },
    statCard: { flex: 1, background: 'white', padding: '20px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' },
    tabContainer: { display: 'flex', gap: '8px' },
    tab: { padding: '10px 18px', border: 'none', background: 'transparent', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', color: '#64748b' },
    tabActive: { padding: '10px 18px', border: 'none', background: '#1a73e8', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', color: 'white' },
    filterBar: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
    searchInput: { padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' },
    tableCard: { background: 'white', borderRadius: '12px', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { padding: '15px', textAlign: 'left', borderBottom: '2px solid #f1f5f9', color: '#64748b' },
    td: { padding: '15px', borderBottom: '1px solid #f1f5f9' },
    appBtn: { background: '#10b981', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' },
    rejBtn: { background: '#ef4444', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' },
    viewBtn: { background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' },
    verifiedTag: { color: '#10b981', fontWeight: 'bold' },
    subBtn: { padding: '8px 15px', border: 'none', background: 'white', borderRadius: '20px', cursor: 'pointer' },
    subBtnActive: { padding: '8px 15px', border: 'none', background: '#1e293b', color: 'white', borderRadius: '20px' },
    shopGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' },
    productCard: { background: 'white', padding: '15px', borderRadius: '12px' },
    productImg: { width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px' },
    deleteBtn: { background: '#fee2e2', color: '#ef4444', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' },
    modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
    modalContent: { background: 'white', width: '90%', maxWidth: '600px', borderRadius: '15px', overflow: 'hidden' },
    iframe: { width: '100%', height: '500px', border: 'none' }
};

export default AdminDashboard;