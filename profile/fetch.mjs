import fs from 'node:fs';
const token=process.env.GITHUB_TOKEN;
if(!token){console.log('No GITHUB_TOKEN, keeping current data.');process.exit(0)}
const {username}=JSON.parse(fs.readFileSync(new URL('config.json',import.meta.url)));
const query=`query($u:String!){user(login:$u){
 contributionsCollection{totalCommitContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}
 pullRequests{totalCount} issues{totalCount}
 repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false){totalCount nodes{stargazerCount languages(first:10){edges{size node{name}}}}}}}`;
const r=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:`bearer ${token}`},body:JSON.stringify({query,variables:{u:username}})});
const j=await r.json();
if(!j.data?.user){console.error(JSON.stringify(j));process.exit(1)}
const u=j.data.user,c=u.contributionsCollection,langs={};
for(const n of u.repositories.nodes)for(const e of n.languages.edges)langs[e.node.name]=(langs[e.node.name]||0)+e.size;
fs.mkdirSync(new URL('data/',import.meta.url),{recursive:true});
fs.writeFileSync(new URL('data/github.json',import.meta.url),JSON.stringify({
 days:c.contributionCalendar.weeks.flatMap(w=>w.contributionDays.map(d=>[d.date,d.contributionCount])),
 total:c.contributionCalendar.totalContributions,
 stats:{Commits:c.totalCommitContributions,PRs:u.pullRequests.totalCount,Issues:u.issues.totalCount,Stars:u.repositories.nodes.reduce((a,n)=>a+n.stargazerCount,0),Repos:u.repositories.totalCount},
 langs}));
