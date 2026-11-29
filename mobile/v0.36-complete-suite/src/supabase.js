import {createClient} from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
// The publishable key is designed for client-side use; RLS remains the authorization boundary.
const url=process.env.EXPO_PUBLIC_SUPABASE_URL||'https://cjtnmaeogjfnwyhwjprg.supabase.co';
const key=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||'sb_publishable_GR9qtxLLbmcR7z7e15-PkQ_45KMrQdS';
export const configured=Boolean(url&&key&&!url.includes('YOUR_PROJECT')&&!key.includes('YOUR_SUPABASE'));
export const supabase=configured?createClient(url,key,{auth:{storage:AsyncStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,flowType:'pkce'}}):null;
