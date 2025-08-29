# DevTinder APIs

## authRouter
- POST /signup
- POST /login
- POST /logout

## profileRouter
- GET /profile/view
- PATCH /profile/edit
- PATCH /profile/password // Forgot password API

## connectionRequestRouter
- POST /request/send/:status/:userId 
 -status: interested, ignored
- POST /request/review/:status/:requestId
 -status: accepted, rejected

## userRouter
- GET /user/requests/received
- GET /user/connections
- GET /user/feed - Gets you the profiles of other users on platform


Status: ignored, interested, accepeted, rejected


feed-pagination:

/feed?page=1&limit=10 =>1-10 => skip(0) limit(10)
/feed?page=2&limit=10 =>11-20 => skip(10) limit(10)
/feed?page=3&limit=10 =>21-30 => skip(20) limit(10)

skip = (page - 1) * limit