import json,urllib.request
for u in ["https://jsonplaceholder.typicode.com/posts/1","https://api.agify.io?name=sujan"]:
    print(u, json.load(urllib.request.urlopen(u)))
