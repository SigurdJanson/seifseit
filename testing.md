# What to Test

## Basic Manual Tests

1. Switch the language
2. Open each page
3. Try filters in writing or publications
4. Test the counters on the "about" page
5. Open the [imprint](https://seifseit.de/imprint) (footer)


## llms.txt

**Test Apache configuration**
```sh
curl -I https://seifseit.de/
```

Expected result:
```sh
Link: <llms.txt>; rel="describedby"
```

**Test file access is correct**
Open `https://seifseit.de/llms.txt` in the browser.

Expected result: the pgae opens.

