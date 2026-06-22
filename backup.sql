--
-- PostgreSQL database dump
--

\restrict QydkCzF7i6yoCLYfLWPfSa3TfQ594DqS1bdabNSYsdeF338oVik5AhtupexZd72

-- Dumped from database version 17.10 (Debian 17.10-0+deb13u1)
-- Dumped by pg_dump version 17.10 (Debian 17.10-0+deb13u1)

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
-- Name: platforms; Type: TABLE; Schema: public; Owner: thesis_user
--

CREATE TABLE public.platforms (
    id integer NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    supported_chains text[],
    chain_count integer,
    tvl numeric,
    audit_status text,
    bridge_count integer,
    last_updated timestamp without time zone DEFAULT now(),
    fee_percent numeric,
    category text
);


ALTER TABLE public.platforms OWNER TO thesis_user;

--
-- Name: platforms_id_seq; Type: SEQUENCE; Schema: public; Owner: thesis_user
--

CREATE SEQUENCE public.platforms_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.platforms_id_seq OWNER TO thesis_user;

--
-- Name: platforms_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: thesis_user
--

ALTER SEQUENCE public.platforms_id_seq OWNED BY public.platforms.id;


--
-- Name: platforms id; Type: DEFAULT; Schema: public; Owner: thesis_user
--

ALTER TABLE ONLY public.platforms ALTER COLUMN id SET DEFAULT nextval('public.platforms_id_seq'::regclass);


--
-- Data for Name: platforms; Type: TABLE DATA; Schema: public; Owner: thesis_user
--

COPY public.platforms (id, name, slug, supported_chains, chain_count, tvl, audit_status, bridge_count, last_updated, fee_percent, category) FROM stdin;
1	LI.FI	lifi	{ethereum,arbitrum,polygon,optimism,bsc}	30	\N	audited	20	2026-06-20 04:13:27.688157	0.3	aggregator
2	Rango	rango	{ethereum,bsc,solana,cosmos,bitcoin}	85	\N	audited	70	2026-06-20 04:13:27.688157	0.3	aggregator
3	Squid Router	squid	{ethereum,arbitrum,polygon,cosmos,avalanche}	30	\N	audited	15	2026-06-20 04:13:27.688157	0.2	aggregator
4	Bungee	bungee	{ethereum,arbitrum,polygon,optimism,bsc}	20	\N	audited	10	2026-06-20 04:13:27.688157	0.3	aggregator
5	Stargate	stargate	{ethereum,arbitrum,polygon,optimism,bsc,avalanche}	10	\N	audited	1	2026-06-20 04:13:27.688157	0.06	bridge
6	Hop Protocol	hop	{ethereum,arbitrum,polygon,optimism,gnosis}	6	\N	audited	1	2026-06-20 04:13:27.688157	0.04	bridge
\.


--
-- Name: platforms_id_seq; Type: SEQUENCE SET; Schema: public; Owner: thesis_user
--

SELECT pg_catalog.setval('public.platforms_id_seq', 6, true);


--
-- Name: platforms platforms_pkey; Type: CONSTRAINT; Schema: public; Owner: thesis_user
--

ALTER TABLE ONLY public.platforms
    ADD CONSTRAINT platforms_pkey PRIMARY KEY (id);


--
-- Name: platforms platforms_slug_key; Type: CONSTRAINT; Schema: public; Owner: thesis_user
--

ALTER TABLE ONLY public.platforms
    ADD CONSTRAINT platforms_slug_key UNIQUE (slug);


--
-- PostgreSQL database dump complete
--

\unrestrict QydkCzF7i6yoCLYfLWPfSa3TfQ594DqS1bdabNSYsdeF338oVik5AhtupexZd72

