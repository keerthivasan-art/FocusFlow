using System;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
[assembly:System.Reflection.AssemblyTitle("FocusFlow")]
[assembly:System.Reflection.AssemblyVersion("5.0.0.0")]
class FocusFlow : Form {
 const string Home="https://focusflow.example/index.html";
 readonly WebView2 view=new WebView2();
 readonly NotifyIcon tray=new NotifyIcon();
 const string run=@"Software\Microsoft\Windows\CurrentVersion\Run";
 [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool RegisterHotKey(IntPtr handle,int id,uint modifiers,uint key);
 [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool UnregisterHotKey(IntPtr handle,int id);
 void Send(string cmd){if(view.CoreWebView2!=null)view.CoreWebView2.PostWebMessageAsString(cmd);}
 void Restore(){Show();WindowState=FormWindowState.Normal;Activate();}
 Rectangle saved;
 void Mini(){
  Restore();
  if(!TopMost){saved=Bounds;MinimumSize=new Size(300,340);ClientSize=new Size(340,410);TopMost=true;}
  else{TopMost=false;MinimumSize=new Size(410,540);Bounds=saved;}
 }
 protected override void WndProc(ref Message m){
  if(m.Msg==0x312){
   if(m.WParam.ToInt32()==1)Send("toggle");
   if(m.WParam.ToInt32()==2){Mini();Send("compact");}
  }
  base.WndProc(ref m);
 }
 void SetupTray(){
  var menu=new ContextMenuStrip();
  menu.Items.Add("Open FocusFlow",null,(s,e)=>Restore());
  menu.Items.Add("Start / pause",null,(s,e)=>Send("toggle"));
  menu.Items.Add("Reset timer",null,(s,e)=>Send("reset"));
  menu.Items.Add("Toggle mini timer",null,(s,e)=>{Mini();Send("compact");});
  var startup=new ToolStripMenuItem("Start with Windows");
  startup.Checked=Microsoft.Win32.Registry.GetValue(@"HKEY_CURRENT_USER\"+run,"FocusFlow",null)!=null;
  startup.Click+=(s,e)=>{try{using(var k=Microsoft.Win32.Registry.CurrentUser.CreateSubKey(run)){
   if(startup.Checked)k.DeleteValue("FocusFlow",false);
   else k.SetValue("FocusFlow","\""+Application.ExecutablePath+"\"");
   startup.Checked=!startup.Checked;
  }}catch(Exception ex){MessageBox.Show(ex.Message);}};
  menu.Items.Add(startup);
  menu.Items.Add("Exit",null,(s,e)=>Close());
  tray.Text="FocusFlow";tray.Icon=Icon;tray.ContextMenuStrip=menu;tray.DoubleClick+=(s,e)=>Restore();tray.Visible=true;
  Resize+=(s,e)=>{if(WindowState==FormWindowState.Minimized)Hide();};
  bool timer=RegisterHotKey(Handle,1,0x4003,(uint)Keys.F);
  bool widget=RegisterHotKey(Handle,2,0x4003,(uint)Keys.M);
  if(!timer||!widget)tray.ShowBalloonTip(3000,"FocusFlow","Some shortcuts are unavailable. Use the tray menu.",ToolTipIcon.Info);
  FormClosed+=(s,e)=>{UnregisterHotKey(Handle,1);UnregisterHotKey(Handle,2);tray.Visible=false;tray.Dispose();menu.Dispose();};
 }
 FocusFlow(){
  Text="FocusFlow Studio"; Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
  StartPosition=FormStartPosition.CenterScreen;
  ClientSize=new Size(1200,820); MinimumSize=new Size(410,540);
  view.Dock=DockStyle.Fill; Controls.Add(view);
 }
 protected override async void OnShown(EventArgs args){
  base.OnShown(args);
  try{
   string folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"FocusFlow","Profile");
   var env=await CoreWebView2Environment.CreateAsync(null,folder);
   if(IsDisposed)return;
   await view.EnsureCoreWebView2Async(env);
   if(IsDisposed)return;
   var core=view.CoreWebView2;
   core.SetVirtualHostNameToFolderMapping("focusflow.example",Path.Combine(Application.StartupPath,"web"),CoreWebView2HostResourceAccessKind.Deny);
   core.NavigationStarting+=(s,e)=>{if(e.Uri!=Home)e.Cancel=true;};
   core.NewWindowRequested+=(s,e)=>{e.Handled=true;};
   SetupTray();
   core.WebMessageReceived+=(s,e)=>{
    if(e.Source!=Home)return;
    string cmd=e.TryGetWebMessageAsString();
    if(cmd=="mini")Mini();
    if(cmd=="focusDone"||cmd=="breakDone")tray.ShowBalloonTip(4000,"FocusFlow",cmd=="focusDone"?"Time for a break":"Break finished",ToolTipIcon.Info);
   };
   core.ContainsFullScreenElementChanged+=(s,e)=>{FormBorderStyle=core.ContainsFullScreenElement?FormBorderStyle.None:FormBorderStyle.Sizable;WindowState=core.ContainsFullScreenElement?FormWindowState.Maximized:FormWindowState.Normal;};
   core.PermissionRequested+=(s,e)=>{
    if(!e.Uri.StartsWith("https://focusflow.example/",StringComparison.OrdinalIgnoreCase)) e.State=CoreWebView2PermissionState.Deny;
   };
   core.DownloadStarting+=(s,e)=>{e.Handled=false;};
   core.Navigate(Home);
  }catch(Exception e){
   if(!IsDisposed){MessageBox.Show("Check that Microsoft Edge WebView2 Runtime is installed.\n"+e.Message,"FocusFlow");Close();}
  }
 }
 [STAThread] static void Main(){
  using(var m=new System.Threading.Mutex(false,@"Local\FocusFlowPhase3")){
   Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false);
   Application.Run(new FocusFlow());
  }
 }
}
