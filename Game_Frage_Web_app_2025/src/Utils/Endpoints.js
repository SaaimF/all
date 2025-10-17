const ENDPOINTS = {
    AUTH: {
        LOGIN: `login`,
    },
    GETPRODUCTS: {
        GET: `posts-back`,
    },
    UPDATEPRODUCTS: {
        PUT: `post`,
    },
    GETORDERLISTS: {
        GET: `payment`,
        PUT: `payment`,

    },
    GETBUYER: {
        GET: `users`,
    },
    GETBUYERINFO: {
        GET: `user-back`,
    },
    DELETEBUYERINFO: {
        DELETE: `user`
    },
    KYCAPPROVED: {
        GET: `kyc-approved`
    },
    KYCDECLINED: {
        GET: `kyc-declined`
    },
    KYCPENDING: {
        GET: `kyc-pending`
    },
    KYCUPDATE: {
        PUT: `admin/kyc`
    },
    USERUPDATE: {
        PUT: `user-status`
    },
    PROFILEUPDATE: {
        PUT: `profile`
    },
    GETUSERBYID: {
        GET: `user-back`
    },
    GETDISPUTED: {
        GET: `dispute/`
    },
    GETBANKDETAILS: {
        GET: `user-back/`
    },
    GETCATEGORIES: {
        GET: `categories`
    }
};

export default ENDPOINTS;