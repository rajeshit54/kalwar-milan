import OTPLogin from '../components/OTPLogin'

export default function Home() {
  return (
    <main style={{padding:'40px',background:'#fff8f0',minHeight:'100vh'}}>
      <div style={{maxWidth:'700px',margin:'auto',background:'white',padding:'40px',borderRadius:'16px'}}>
        <h1 style={{color:'#7f1d1d'}}>Kalwar Milan</h1>
        <p>Free Matrimonial Website with OTP Login</p>

        <OTPLogin />

        <hr style={{margin:'30px 0'}} />

        <h2>Features</h2>
        <ul>
          <li>Mobile Number Login</li>
          <li>OTP Authentication</li>
          <li>Bride & Groom Profiles</li>
          <li>Firebase Backend</li>
          <li>Free Hosting on Vercel</li>
        </ul>
      </div>
    </main>
  )
}
