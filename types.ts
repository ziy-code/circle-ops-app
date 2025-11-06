{\rtf1\ansi\ansicpg1252\cocoartf2709
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 export enum VendorType \{\
    Supplier = 'Supplier',\
    Seller = 'Seller'\
\}\
\
export interface Vendor \{\
    id: string; // uuid\
    name: string;\
    contact: string;\
    location: string;\
    type: VendorType;\
    code: string;\
    created_at?: string;\
\}\
\
export interface MasterCategory \{\
    id: string; // uuid\
    name: string;\
    code: string;\
    created_at?: string;\
\}\
\
export interface ProductType \{\
    id: string; // uuid\
    master_category_id: string;\
    name: string;\
    code: string;\
    created_at?: string;\
\}\
\
export interface ProductQuantity \{\
    product_type_id: string;\
    quantity: number;\
\}\
\
export interface SKU \{\
    id: string;\
    code: string;\
    product_type_id: string;\
\}\
\
export enum BatchStage \{\
    AT_LAUNDRY = 'At Laundry',\
    SORTING = 'Sorting',\
    COMPLETED = 'Completed'\
\}\
\
export interface Batch \{\
    id: string; // e.g., MC-VEN001\
    vendor_id: string;\
    master_category_id: string;\
    batch_number: number;\
    stage: BatchStage;\
    created_at: string; // ISO Date string\
    received_from_laundry_at?: string;\
    sorted_at?: string;\
    product_quantities: ProductQuantity[];\
    skus: SKU[];\
    total_items: number;\
\}}