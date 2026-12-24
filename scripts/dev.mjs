import {spawn} from 'node:child_process';
const python = process.platform === 'win32' ? '.venv312/Scripts/python.exe' : '.venv/bin/python';
const api = spawn(python,['-m','uvicorn','apps.api.main:app','--no-access-log'],{stdio:'inherit'});
const web = spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--webpack','-H','127.0.0.1'],{cwd:'apps/web',stdio:'inherit'});
function stop(){api.kill();web.kill()}
for(const child of [api,web]){
  child.on('error',err=>{console.error(err);process.exitCode=1;stop()});
  child.on('exit',code=>{if(code)process.exitCode=code;stop()});
}
process.on('SIGINT',stop);
process.on('SIGTERM',stop);
