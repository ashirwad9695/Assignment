import React from 'react';

const Profile = () => {
  return (
    <div className="screen-container" style={{ padding: '0', backgroundColor: '#f7f8f9' }}>
      <div style={{ backgroundColor: '#fff', padding: '20px', fontSize: '18px', color: '#1d2226' }}>
        Account Settings
      </div>
      
      <div style={{ padding: '30px 20px', backgroundColor: '#f7f8f9' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
          <div style={{ position: 'relative', marginRight: '20px' }}>
            <div style={{ 
              width: '76px', 
              height: '76px', 
              borderRadius: '50%', 
              backgroundColor: '#e5e5e5', 
              backgroundImage: 'url("https://i.pravatar.cc/150?img=32")',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '0',
              right: '-6px',
              backgroundColor: '#6c25ff',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: 'white'
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: '500', color: '#1d2226', marginBottom: '4px' }}>Marry Doe</div>
            <div style={{ fontSize: '14px', color: '#1d2226', opacity: '0.8' }}>Marry@Gmail.Com</div>
          </div>
        </div>
        
        <p style={{ fontSize: '15px', color: '#1d2226', lineHeight: '1.5', opacity: '0.8' }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div style={{ borderTop: '1px dashed #cbc3e3', margin: '10px 0', opacity: 0.5 }}></div>
    </div>
  );
};

export default Profile;
