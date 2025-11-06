{\rtf1\ansi\ansicpg1252\cocoartf2709
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ createClient \} from '@supabase/supabase-js';\
\
// IMPORTANT: Replace with your project's URL and anon key.\
const supabaseUrl = 'https://jdghrcisxdenqobhrbgn.supabase.co';\
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkZ2hyY2lzeGRlbnFvYmhyYmduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0MzQ4MTUsImV4cCI6MjA3ODAxMDgxNX0.oqLNXA-4otW0kA0pPEXVWJ85KGdM23kb62X1p_5lV-A';\
\
// FIX: Removed obsolete checks for placeholder Supabase credentials.\
// These checks were causing TypeScript errors after the credentials were provided.\
\
\
// The `global` type declaration is necessary to attach the Supabase client\
// to the window object in a type-safe way when not in a module context.\
declare global \{\
  interface Window \{\
    supabase: any;\
  \}\
\}\
\
export const supabase = createClient(supabaseUrl, supabaseAnonKey);\
\
// Assigning to window for CDN build in this environment.\
window.supabase = supabase;}