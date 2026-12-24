import './style.css'
export const metadata = {title:'LINGUA · Communication studio'}
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en-SG"><body>{children}</body></html>
}
