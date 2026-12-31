from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
class Demo(BaseHTTPRequestHandler):
 def do_GET(self):
  path=urlsplit(self.path).path
  if path=='/':
   self.send_response(302)
   self.send_header('Location','/A')
   self.end_headers()
   return
  if path not in ('/A','/B'):
   self.send_error(404)
   return
  data=(Path(__file__).resolve().parent.parent/('SleepTight-'+path[-1]+'.html')).read_bytes()
  self.send_response(200)
  self.send_header('Content-Type','text/html;charset=utf-8')
  self.send_header('Content-Length',str(len(data)))
  self.send_header('Cache-Control','no-store')
  self.end_headers()
  self.wfile.write(data)
ThreadingHTTPServer(('127.0.0.1',48723),Demo).serve_forever()
