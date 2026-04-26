--
-- PostgreSQL database dump
--

\restrict FWpfdyW2BinUjM8EAJ9g2acpEscmnq7PcN3pPJg1li3g5A8eDCuLEdv0IxCuzR9

-- Dumped from database version 18.3 (Homebrew)
-- Dumped by pg_dump version 18.3 (Homebrew)

-- Started on 2026-04-27 02:10:01 IST

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 220 (class 1259 OID 16405)
-- Name: Company; Type: TABLE; Schema: public; Owner: sahil
--

CREATE TABLE public."Company" (
    id text NOT NULL,
    name text,
    address text,
    tel integer,
    email text NOT NULL,
    owner_id text NOT NULL,
    contact_id text NOT NULL,
    is_deactivated boolean DEFAULT false NOT NULL
);


ALTER TABLE public."Company" OWNER TO sahil;

--
-- TOC entry 222 (class 1259 OID 16429)
-- Name: Product; Type: TABLE; Schema: public; Owner: sahil
--

CREATE TABLE public."Product" (
    id text NOT NULL,
    name text NOT NULL,
    "nameFr" text NOT NULL,
    "GTIN" bigint NOT NULL,
    description text,
    "descriptionFr" text,
    "brandName" text NOT NULL,
    country text NOT NULL,
    "grossWeight" integer,
    "netWeight" integer,
    weight integer,
    "isHidden" boolean DEFAULT false NOT NULL,
    "companyId" text NOT NULL,
    image text DEFAULT 'uploads/default.png'::text NOT NULL
);


ALTER TABLE public."Product" OWNER TO sahil;

--
-- TOC entry 221 (class 1259 OID 16419)
-- Name: User; Type: TABLE; Schema: public; Owner: sahil
--

CREATE TABLE public."User" (
    id text NOT NULL,
    name text NOT NULL,
    email text NOT NULL,
    mobile integer NOT NULL
);


ALTER TABLE public."User" OWNER TO sahil;

--
-- TOC entry 219 (class 1259 OID 16391)
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: sahil
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO sahil;

--
-- TOC entry 3873 (class 0 OID 16405)
-- Dependencies: 220
-- Data for Name: Company; Type: TABLE DATA; Schema: public; Owner: sahil
--

INSERT INTO public."Company" VALUES ('d7bd6348-0b04-48ee-b4b7-bcfcc03a15e7', 'international', 'oasasm', 123456789, 's@s.com', '23d3a4aa-4c0e-45d3-9ba4-981ce3857e02', 'b6bbbd69-9ac0-4032-b610-39bfe909e47f', false);


--
-- TOC entry 3875 (class 0 OID 16429)
-- Dependencies: 222
-- Data for Name: Product; Type: TABLE DATA; Schema: public; Owner: sahil
--

INSERT INTO public."Product" VALUES ('7ec03a0e-9b9d-456d-80bb-b1e4390bfcbc', 'Sahil', 'SAhil', 1234567890245, 'saksao', 'osmaosma', 'osoamsa', 'osaosma', 1231, 12121, 121, false, 'd7bd6348-0b04-48ee-b4b7-bcfcc03a15e7', 'uploads/default.png');


--
-- TOC entry 3874 (class 0 OID 16419)
-- Dependencies: 221
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: sahil
--

INSERT INTO public."User" VALUES ('23d3a4aa-4c0e-45d3-9ba4-981ce3857e02', 'sahil', 's@s.com', 123456789);
INSERT INTO public."User" VALUES ('b6bbbd69-9ac0-4032-b610-39bfe909e47f', 'joe', 'j@s.com', 123456789);


--
-- TOC entry 3872 (class 0 OID 16391)
-- Dependencies: 219
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: sahil
--

INSERT INTO public._prisma_migrations VALUES ('d08e6e07-82a1-406a-aa0e-3b4729f01343', 'ab9655530854e3b513a0ad2056320240a44b061b26868e47d87a00888c69973f', '2026-04-26 16:43:33.215454+05:30', '20260426111333_init', NULL, NULL, '2026-04-26 16:43:33.195902+05:30', 1);
INSERT INTO public._prisma_migrations VALUES ('10e63766-a59e-4aa8-890f-9dc27e963234', '2426594303252112e9b083b627474bb1840f7560e96f94d819ee00fe3951a746', '2026-04-26 17:42:16.526437+05:30', '20260426121216', NULL, NULL, '2026-04-26 17:42:16.525423+05:30', 1);
INSERT INTO public._prisma_migrations VALUES ('cd5a4b6d-1293-4be6-b5f2-20b2bd8dedde', '01baa06e3440df93a9fafcb9559b20ccf79ab06e978f2d42995d675d927fd895', '2026-04-26 17:51:38.129133+05:30', '20260426122138_unique_added', NULL, NULL, '2026-04-26 17:51:38.120706+05:30', 1);
INSERT INTO public._prisma_migrations VALUES ('40bb1a31-f7cb-41f3-9fdb-521aadd60b99', '8019483fb22d58f1d6f090c9da4d2964af50ed5dfab4c26e46d1050e065627e9', '2026-04-26 17:56:27.973049+05:30', '20260426122627_fixed_2', NULL, NULL, '2026-04-26 17:56:27.963588+05:30', 1);
INSERT INTO public._prisma_migrations VALUES ('4da7269f-f58c-44c0-9a81-5314c968dd69', '3bda8562dca366f67d6378563f73bd918e68e634031a02d758ace17fb2a3bebe', '2026-04-26 21:38:36.652738+05:30', '20260426160836_fixed_product', NULL, NULL, '2026-04-26 21:38:36.637118+05:30', 1);
INSERT INTO public._prisma_migrations VALUES ('1e118e75-7ef5-4cc0-b322-3dd8d9ef43fc', '2db20492a8d4741c065f262cb59211eb12db7a155c70479fd8099432216d9b17', '2026-04-26 23:09:08.549723+05:30', '20260426173908_image_default', NULL, NULL, '2026-04-26 23:09:08.545735+05:30', 1);


--
-- TOC entry 3715 (class 2606 OID 16418)
-- Name: Company Company_pkey; Type: CONSTRAINT; Schema: public; Owner: sahil
--

ALTER TABLE ONLY public."Company"
    ADD CONSTRAINT "Company_pkey" PRIMARY KEY (id);


--
-- TOC entry 3721 (class 2606 OID 16443)
-- Name: Product Product_pkey; Type: CONSTRAINT; Schema: public; Owner: sahil
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_pkey" PRIMARY KEY (id);


--
-- TOC entry 3718 (class 2606 OID 16428)
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: sahil
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- TOC entry 3712 (class 2606 OID 16404)
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: sahil
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- TOC entry 3713 (class 1259 OID 16444)
-- Name: Company_email_key; Type: INDEX; Schema: public; Owner: sahil
--

CREATE UNIQUE INDEX "Company_email_key" ON public."Company" USING btree (email);


--
-- TOC entry 3719 (class 1259 OID 17069)
-- Name: Product_GTIN_key; Type: INDEX; Schema: public; Owner: sahil
--

CREATE UNIQUE INDEX "Product_GTIN_key" ON public."Product" USING btree ("GTIN");


--
-- TOC entry 3716 (class 1259 OID 16806)
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: sahil
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- TOC entry 3722 (class 2606 OID 16451)
-- Name: Company Company_contact_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: sahil
--

ALTER TABLE ONLY public."Company"
    ADD CONSTRAINT "Company_contact_id_fkey" FOREIGN KEY (contact_id) REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 3723 (class 2606 OID 16446)
-- Name: Company Company_owner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: sahil
--

ALTER TABLE ONLY public."Company"
    ADD CONSTRAINT "Company_owner_id_fkey" FOREIGN KEY (owner_id) REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 3724 (class 2606 OID 16926)
-- Name: Product Product_companyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: sahil
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES public."Company"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


-- Completed on 2026-04-27 02:10:01 IST

--
-- PostgreSQL database dump complete
--

\unrestrict FWpfdyW2BinUjM8EAJ9g2acpEscmnq7PcN3pPJg1li3g5A8eDCuLEdv0IxCuzR9

