import React,{useEffect,useState} from 'react';
import {SafeAreaView,View,Text,TextInput,Pressable,ActivityIndicator,ScrollView,StyleSheet} from 'react-native';
import {supabase,configured} from './src/supabase';
import {initDb,addActivity,listActivities} from './src/local-db';
import {syncActivity} from './src/sync';
const sections=[['niyet','Niyet'],['dua','Dua'],['quran','Kur’an'],['dhikr','Zikir']];\ninitDb();
export default function App(){
 const [session,setSession]=useState(null),[email,setEmail]=useState(''),[password,setPassword]=useState('');
 const [busy,setBusy]=useState(false),[message,setMessage]=useState(''),[tab,setTab]=useState('niyet'),[refresh,setRefresh]=useState(0);
 useEffect(()=>{if(!supabase)return;supabase.auth.getSession().then(({data})=>setSession(data.session));
 const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>setSession(s));return()=>subscription.unsubscribe();},[]);
 const activities=listActivities();
 async function auth(mode){if(!supabase)return setMessage('Önce .env içindeki Supabase bilgilerini girin.');
 setBusy(true);try{const res=mode==='signup'?await supabase.auth.signUp({email,password}):await supabase.auth.signInWithPassword({email,password});
 if(res.error)throw res.error;setMessage(mode==='signup'?'Hesap işlemi tamamlandı. E-posta doğrulaması gerekebilir.':'Giriş yapıldı.');}
 catch(e){setMessage(e.message||'Kimlik işlemi başarısız.');}finally{setBusy(false);}}
 async function record(type){addActivity(type,{tab,source:'app'});setMessage('Kaydın cihazına eklendi.');setRefresh(x=>x+1);}
 async function sync(){if(!supabase)return setMessage('Supabase .env yapılandırılmamış.');setBusy(true);try{const r=await syncActivity();setMessage(`Eşitlendi · ${r.uploaded} gönderildi · ${r.downloaded} buluttan alındı`);}catch(e){setMessage(e.message||'Eşitleme başarısız.');}finally{setBusy(false);setRefresh(x=>x+1);}}
 return <SafeAreaView style={s.root}><ScrollView contentContainerStyle={s.content}>
 <Text style={s.logo}>NİYET</Text><Text style={s.subtitle}>Kalbine iyi gelen küçük adımlar.</Text>
 <View style={s.hero}><Text style={s.heroTitle}>Bugün kalbine neyi koyuyorsun?</Text><Text style={s.heroText}>Küçük ve samimi bir niyet, güzel bir başlangıç olabilir.</Text>
 <Pressable style={s.primary} onPress={()=>record('daily_intention')}><Text style={s.primaryText}>Bugünkü niyetimi kaydet</Text></Pressable></View>
 <View style={s.tabs}>{sections.map(([key,label])=><Pressable key={key} style={[s.tab,tab===key&&s.tabOn]} onPress={()=>setTab(key)}><Text style={[s.tabText,tab===key&&s.tabTextOn]}>{label}</Text></Pressable>)}</View>
 <View style={s.panel}><Text style={s.panelTitle}>{sections.find(x=>x[0]===tab)?.[1]} alanı</Text><Text style={s.copy}>Kendine küçük bir zaman ayır. İstersen ilerlemeni tek dokunuşla kaydet.</Text>
 <Pressable style={s.primary} onPress={()=>record(tab+'_activity')}><Text style={s.primaryText}>{tab==='dhikr'?'Zikir yaptım':tab==='quran'?'Kur’an okudum':tab==='dua'?'Dua ettim':'Niyet oluştur'}</Text></Pressable></View>
 <View style={s.panel}><Text style={s.panelTitle}>Hesap & Bulut</Text>{session?<><Text style={s.copy}>Giriş: {session.user.email}</Text><Pressable style={s.secondary} onPress={sync}><Text style={s.secondaryText}>Bulutla eşitle</Text></Pressable><Pressable style={s.secondary} onPress={()=>supabase.auth.signOut()}><Text style={s.secondaryText}>Çıkış yap</Text></Pressable></>:<>{!configured&&<Text style={s.warning}>Supabase bağlantısı için .env ayarları gerekli.</Text>}<TextInput style={s.input} autoCapitalize="none" keyboardType="email-address" placeholder="E-posta" value={email} onChangeText={setEmail}/><TextInput style={s.input} placeholder="Şifre" secureTextEntry value={password} onChangeText={setPassword}/><Pressable style={s.primary} disabled={busy} onPress={()=>auth('signin')}><Text style={s.primaryText}>Giriş yap</Text></Pressable><Pressable style={s.secondary} disabled={busy} onPress={()=>auth('signup')}><Text style={s.secondaryText}>Yeni hesap oluştur</Text></Pressable></>}</View>
 <View style={s.panel}><Text style={s.panelTitle}>Son kayıtlar ({activities.length})</Text>{activities.slice(0,5).map((a)=><Text key={a.id} style={s.copy}>• {a.type} — {new Date(a.occurred_at).toLocaleString('tr-TR')}</Text>)}{activities.length===0&&<Text style={s.copy}>Henüz kayıt yok. İlk adımını ekleyebilirsin.</Text>}</View>
 {busy&&<ActivityIndicator/>}<Text style={s.message}>{message}</Text><Text style={s.foot}>NİYET · Her gün küçük bir adım</Text>
 </ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:'#f3efe5'},content:{padding:20,paddingBottom:40},logo:{textAlign:'center',fontSize:34,fontWeight:'800',letterSpacing:5,color:'#314c3a'},subtitle:{textAlign:'center',color:'#697667',marginBottom:18},hero:{backgroundColor:'#dfe8dc',borderRadius:22,padding:20,marginBottom:14},heroTitle:{fontSize:21,fontWeight:'700',color:'#2d4736',marginBottom:8},heroText:{color:'#536957',lineHeight:21,marginBottom:12},primary:{backgroundColor:'#365642',padding:14,borderRadius:13,alignItems:'center',marginTop:8},primaryText:{color:'#fff',fontWeight:'700'},tabs:{flexDirection:'row',gap:7,marginBottom:12},tab:{flex:1,paddingVertical:12,borderRadius:12,backgroundColor:'#e5e1d7',alignItems:'center'},tabOn:{backgroundColor:'#365642'},tabText:{fontSize:12,color:'#425346',fontWeight:'600'},tabTextOn:{color:'#fff'},panel:{backgroundColor:'#fff',borderRadius:18,padding:16,marginBottom:12,gap:9},panelTitle:{fontSize:17,fontWeight:'700',color:'#314c3a'},copy:{color:'#627063',lineHeight:20},input:{borderWidth:1,borderColor:'#d9ded5',borderRadius:12,padding:12,marginTop:7},secondary:{padding:12,borderWidth:1,borderColor:'#d4ddd2',borderRadius:12,alignItems:'center',marginTop:6},secondaryText:{color:'#365642',fontWeight:'600'},warning:{color:'#8a6841',marginBottom:6},message:{textAlign:'center',color:'#405244',marginVertical:12},foot:{textAlign:'center',color:'#889186',fontSize:12,marginTop:14}});
