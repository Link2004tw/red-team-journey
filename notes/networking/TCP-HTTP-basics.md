---
type: note
phase: Jan
topic: networking
tags:
  - foundations
  - flashcards
  - networking
---

# TCP/HTTP basics

January goal: explain a full TCP/HTTP exchange and scan a box with Nmap. Review these with **Spaced Repetition: Review flashcards in this note** (the note is tagged `flashcards`, so it's a deck).

## TCP handshake

What are the three steps of the TCP three-way handshake? :: SYN, SYN-ACK, ACK

Which side sends the SYN packet, the client or the server? :: The client
<!--SR:!2027-01-02,4,270-->

What sequence of flags does the server reply with in a handshake? :: SYN + ACK

Which flag ends a TCP connection gracefully? :: FIN

## Ports and layers

What layer of the OSI model does TCP operate on? :: Layer 4, the transport layer
<!--SR:!2026-12-30,1,230-->

What port does HTTPS listen on by default? :: 443

What port does HTTP listen on by default? :: 80

What transport protocol do DNS lookups use by default? :: UDP on port 53 (TCP for zone transfers and large responses)
<!--SR:!2027-01-02,4,270-->

## HTTP exchange

Walk through a full HTTP exchange in one sentence. :: The client TCP-connects to the server, sends an HTTP request (method, path, headers, optional body), the server returns a response (status code, headers, body), and the connection is closed or kept alive.
<!--SR:!2027-01-02,4,270-->

What is the difference between a GET and a POST request? :: GET asks for a resource and has no body; POST sends data in the request body for the server to process.

What does status code 301 mean? :: Moved permanently, a permanent redirect

What does status code 403 mean, and how does it differ from 401? :: 403 = forbidden, the server understood you but refuses; 401 = unauthorized, you did not prove who you are (authentication missing or failed)

Which HTTP header tells the server what the client will accept back? :: `Accept`

## Nmap

What does `nmap -sV` do? :: Version detection: probes open ports to guess the service and version behind them

What does `nmap -sS` do, and why is it called a half-open scan? :: SYN scan: it sends SYN, reads the SYN-ACK, then sends RST instead of completing the handshake, so the connection is never fully opened

Which nmap flag runs a script scan with the default scripts? :: `-sC` (equivalent to `--script=default`)

What nmap option sets the timing template, and which value is the fastest/noisiest? :: `-T<0-5>`; `-T5` is fastest and noisiest

---

> Source notes to write as I learn: packet walkthrough of one real exchange with Wireshark, plus one nmap output annotated line by line.
