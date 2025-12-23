const fetch = require('node-fetch'); // Ensure node-fetch is available or use built-in global fetch in Node 18+

const BASE_URL = 'http://localhost:4000';
const TEAM_ID = 'test_team_' + Date.now();
const USER_ID = 'test_user_' + Date.now();

const colors = {
    reset: "\x1b[0m",
    green: "\x1b[32m",
    red: "\x1b[31m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m"
};

async function testEndpoint(name, method, path, body = null, token = null) {
    console.log(`${colors.blue}Testing: ${name} [${method} ${path}]${colors.reset}`);

    try {
        const headers = { 'Content-Type': 'application/json' };
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        } else {
            // Fallback (or separate simulation)
            headers['x-user-id'] = USER_ID;
        }

        const options = {
            method,
            headers,
        };
        if (body) options.body = JSON.stringify(body);

        const res = await fetch(`${BASE_URL}${path}`, options);
        // Handle no content
        let data = {};
        const text = await res.text();
        if (text) {
            try { data = JSON.parse(text); } catch (e) { data = { text }; }
        }

        if (res.ok) {
            console.log(`${colors.green}✔ Success (${res.status})${colors.reset}`);
            // console.log('Response:', JSON.stringify(data, null, 2));
            return data;
        } else {
            console.log(`${colors.red}✘ Failed (${res.status})${colors.reset}`);
            console.log('Response:', JSON.stringify(data, null, 2));
            return null;
        }
    } catch (err) {
        console.log(`${colors.red}✘ Error: ${err.message}${colors.reset}`);
        return null;
    }
}

async function runTests() {
    console.log(`Starting tests...\n`);

    // 1. Register User
    const regRes = await testEndpoint('Register User', 'POST', '/auth/register', {
        email: `test_${Date.now()}@example.com`,
        password: 'password123',
        name: 'Test User'
    });

    if (!regRes || !regRes.data || !regRes.data.access_token) {
        console.error(`${colors.red}Aborting: Registration failed or no token returned.${colors.reset}`);
        return;
    }
    const token = regRes.data?.access_token;
    const userId = regRes.data?.user?.id || 'unknown_user';
    console.log(`${colors.green}Token obtained. UserID: ${userId}${colors.reset}\n`);

    // Helper with auth header
    const authTestEndpoint = (name, method, path, body) => {
        return testEndpoint(name, method, path, body, token);
    }

    // 2. Create Team
    const teamRes = await authTestEndpoint('Create Team', 'POST', '/team', {
        name: `Test Team ${Date.now()}`
    });

    if (!teamRes || !teamRes.data || !teamRes.data.id) {
        console.error(`${colors.red}Aborting: Team creation failed.${colors.reset}`);
        return;
    }
    const teamId = teamRes.data.id;
    console.log(`${colors.green}Team Created: ${teamId}${colors.reset}\n`);

    // --- Onboarding ---
    const onboardingResult = await authTestEndpoint('Submit Onboarding', 'POST', '/seller-profile/submit', {
        userId: userId,
        teamId: teamId, // Use real teamID
        name: "Test Seller Entity",
        marketCategories: ["Electronics", "Home"],
        onboardingData: { step: 1, completed: true }
    });

    await authTestEndpoint('Get Onboarding Status', 'GET', `/seller-profile/status?teamId=${teamId}`);
    await authTestEndpoint('Get Sendback/Feedback', 'GET', `/seller-profile/sendback?teamId=${teamId}`);

    // --- Shipping Profiles ---
    const shippingProfile = await authTestEndpoint('Create Shipping Profile', 'POST', '/logistics/shipping-profiles', {
        teamId: teamId,
        name: "Express Shipping",
        isDefault: true,
        regions: [{ code: "US", price: 15 }],
        notes: "Created via test script"
    });

    if (shippingProfile && shippingProfile.data && shippingProfile.data.id) {
        const spId = shippingProfile.data.id;
        await authTestEndpoint('Get Shipping Profiles', 'GET', `/logistics/shipping-profiles?teamId=${teamId}`);
        await authTestEndpoint('Update Shipping Profile', 'PATCH', `/logistics/shipping-profiles/${spId}`, {
            name: "Express Shipping Updated",
            notes: "Updated via test script"
        });
        await authTestEndpoint('Delete Shipping Profile', 'DELETE', `/logistics/shipping-profiles/${spId}`);
    } else {
        console.log(`${colors.yellow}⚠ Skipping update/delete tests due to creation failure${colors.reset}`);
    }

    // --- Live Sessions (MyLivedealz-bk) ---
    console.log('\n--- Testing Live Sessions (MyLivedealz) ---');
    const liveSession = await authTestEndpoint('Create Live Session', 'POST', '/live/sessions', {
        title: "Test Session " + Date.now(),
        hostType: "Seller",
        category: "Electronics",
        language: "en",
        liveType: "retail",
        startTime: new Date(Date.now() + 3600000).toISOString() // 1 hour from now
        // MyLivedealz might not check User/Team FKs so strictly, or maybe it does?
        // But we now send valid header.
    });

    if (liveSession && (liveSession.id || liveSession.data?.id)) {
        const sid = liveSession.id || liveSession.data.id;
        await authTestEndpoint('Get Live Session', 'GET', `/live/sessions/${sid}`);
        await authTestEndpoint('Get Upcoming Sessions', 'GET', `/live/sessions/upcoming`);

        // --- Interaction Tests ---
        console.log('\n--- Interaction Tests ---');
        await authTestEndpoint('RSVP to Session', 'POST', `/live/sessions/${sid}/rsvp`, {
            userId: userId,
            status: 'attending'
        });

        await authTestEndpoint('Ask Question', 'POST', `/live/sessions/${sid}/question`, {
            userId: userId,
            text: "Hello! Is this product available in blue?"
        });

        await authTestEndpoint('Start Session', 'POST', `/live/sessions/${sid}/start`);
        await authTestEndpoint('End Session', 'POST', `/live/sessions/${sid}/end`);

    } else {
        console.log(`${colors.yellow}⚠ Skipping Live Session interaction tests due to creation failure${colors.reset}`);
    }

    // --- Orders ---
    console.log('\n--- Testing Orders ---');
    await authTestEndpoint('Get All Orders', 'GET', `/orders?buyerId=${userId}`);

    // --- Catalog (Products) ---
    console.log('\n--- Testing Catalog ---');
    const listingRes = await authTestEndpoint('Create Listing', 'POST', '/catalog/listing', {
        sku: `SKU-${Date.now()}`,
        title: "Test Product " + Date.now(),
        description: "A test product for verification",
        marketplaces: ['edumart', 'gadgetmart'],
        category: "Electronics",
        price: 99.99,
        inventory: 100,
        teamId: teamId
    });

    let listingId = null;
    if (listingRes && (listingRes.id || (listingRes.data && listingRes.data.id))) {
        listingId = listingRes.id || listingRes.data.id;
        console.log(`${colors.green}Listing Created: ${listingId}${colors.reset}`);
    } else {
        console.log(`${colors.yellow}⚠ Skipping Listing dependent tests (Quotes, Orders)${colors.reset}`);
    }

    // --- Order Creation (Required for Disputes) ---
    console.log('\n--- Creating Order (needed for Disputes) ---');
    let orderId = null;
    if (listingId) {
        const orderRes = await authTestEndpoint('Create Order', 'POST', '/orders', {
            buyerId: userId,
            products: [
                { listingId: listingId, quantity: 1 }
            ],
            channel: "WEB",
            currency: "USD"
        });
        if (orderRes && (orderRes.id || (orderRes.data && orderRes.data.id))) {
            orderId = orderRes.id || orderRes.data.id;
            console.log(`${colors.green}Order Created: ${orderId}${colors.reset}`);
        }
    }

    // --- Search ---
    console.log(colors.blue + "Testing: Search Listings [POST /catalog/search]" + colors.reset);
    await authTestEndpoint('Search Listings', 'POST', '/catalog/search', {
        query: "Test Product",
        marketplace: "edumart"
    });

    // --- Wholesale (Quotes) ---
    console.log('\n--- Testing Wholesale ---');
    if (listingId) {
        // Create Price List first
        await authTestEndpoint('Create Price List', 'POST', '/wholesale/price-lists', {
            teamId: teamId,
            name: "Standard Wholesale",
            rules: [{ rule: "min_qty_10", discount: 10 }]
        });

        // Create Quote
        // Receiver ID can be same user for test, or dummy. 
        // Logic might require valid user. Use same userID for simplicity if allowed.
        await authTestEndpoint('Create Quote', 'POST', '/wholesale/quotes', {
            senderId: userId,
            receiverId: userId, // Self-quote for test
            currency: "USD",
            items: [
                { listingId: listingId, quantity: 50, price: 45.00 }
            ]
        });
    }

    // --- 9. Deals / Promotions ---
    console.log("\n" + colors.blue + "--- Testing Deals / Promotions ---" + colors.reset);
    console.log(colors.blue + "Testing: Create Deal [POST /deal]" + colors.reset);
    await authTestEndpoint('Create Deal', 'POST', '/deal', {
        name: "Holiday Special " + Date.now(),
        promoType: "COMBINATION",
        involveCreator: false,
        hasRegulated: false,
        timing: { start: new Date().toISOString(), end: new Date(Date.now() + 86400000).toISOString() }
    });

    // --- 10. Cart / Checkout ---
    console.log("\n" + colors.blue + "--- Testing Cart / Checkout ---" + colors.reset);
    if (listingId) {
        console.log(colors.blue + "Testing: Validate Cart [POST /cart/validate]" + colors.reset);
        await authTestEndpoint('Validate Cart', 'POST', '/cart/validate', {
            items: [
                { listingId: listingId, quantity: 2 }
            ]
        });
    } else {
        console.log(colors.yellow + "⚠ Skipping Cart tests (No Listing ID)" + colors.reset);
    }

    // --- 11. Templates ---
    console.log("\n" + colors.blue + "--- Testing Templates ---" + colors.reset);
    const tmplRes = await authTestEndpoint('Create Template', 'POST', '/catalog/templates', {
        name: "EV Charger Specs",
        category: "Electronics",
        notes: "Standard wallbox types",
        attrs: [{ name: "Power", type: "number", required: true }],
        teamId: teamId
    });

    if (tmplRes && (tmplRes.id || tmplRes.data?.id)) {
        await authTestEndpoint('Get Templates', 'GET', `/catalog/templates?teamId=${teamId}`);
        // await authTestEndpoint('Delete Template', 'DELETE', `/catalog/templates/${tmplRes.id}`);
    }

    // --- 12. Media Library ---
    console.log("\n" + colors.blue + "--- Testing Media Library ---" + colors.reset);
    const mediaRes = await authTestEndpoint('Add Media Asset', 'POST', '/catalog/media', {
        url: "https://example.com/image.png",
        type: "IMAGE",
        tags: ["hero", "product"],
        title: "Main Hero Image",
        teamId: teamId
    });

    if (mediaRes && (mediaRes.id || mediaRes.data?.id)) {
        await authTestEndpoint('Get Media Assets', 'GET', `/catalog/media?teamId=${teamId}`);
    }

    // --- 13. Finance ---
    console.log("\n" + colors.blue + "--- Testing Finance ---" + colors.reset);
    await authTestEndpoint('Get My Wallet', 'GET', '/finance/wallet/me');
    await authTestEndpoint('Get Team Wallet', 'GET', `/finance/wallet/${teamId}`);
    await authTestEndpoint('Get Transactions', 'GET', `/finance/transactions/${teamId}`);

    // --- 14. Compliance ---
    console.log("\n" + colors.blue + "--- Testing Compliance ---" + colors.reset);
    await authTestEndpoint('Get Compliance Status', 'GET', '/compliance/status');
    await authTestEndpoint('Get Compliance Reminders', 'GET', '/compliance/reminders');
    await authTestEndpoint('Submit Compliance Doc', 'POST', '/compliance', {
        type: "TOS_AGREEMENT",
        channel: "WEB",
        teamId: teamId,
        data: { signed: true }
    });

    // --- 15. Disputes ---
    console.log("\n" + colors.blue + "--- Testing Disputes ---" + colors.reset);
    if (orderId) {
        const disputeRes = await authTestEndpoint('Create Dispute', 'POST', '/dispute', {
            orderId: orderId, // Use real orderId
            reason: "Item not as described",
            description: "The product has a scratch.",
            teamId: teamId
        });
        if (disputeRes && (disputeRes.id || disputeRes.data?.id)) {
            await authTestEndpoint('Get Dispute Details', 'GET', `/dispute/${disputeRes.id || disputeRes.data.id}`);
        }
    } else {
        console.log(colors.yellow + "⚠ Skipping Dispute tests (No Order ID)" + colors.reset);
    }

    // --- 16. Ops (Feature Flags) ---
    console.log("\n" + colors.blue + "--- Testing Ops ---" + colors.reset);
    await authTestEndpoint('Get Feature Flags', 'GET', '/ops/features');
    await authTestEndpoint('Toggle Feature Flag', 'POST', '/ops/features/toggle', {
        feature: "new_checkout_flow",
        enabled: true
    });

    // --- Create a Creator for Contract Tests ---
    console.log("\n" + colors.blue + "--- Creating Creator (for Contracts) ---" + colors.reset);
    const creatorRes = await authTestEndpoint('Create Creator', 'POST', '/creator', {
        name: "Video Pro Creator",
        handle: "videopro_" + Date.now(),
        tier: "GOLD",
        followerBand: "100k-500k",
        category: "Tech",
        regions: ["US", "UK"],
        languages: ["English"],
        interests: ["Gadgets"],
        rankScore: 95,
        ctr: 4.5,
        conversion: 2.1,
        gmv: 50000,
        dealsCount: 12,
        socialLinks: []
    });
    const creatorId = creatorRes && (creatorRes.id || creatorRes.data?.id);

    // --- 17. Express ---
    console.log("\n" + colors.blue + "--- Testing Express ---" + colors.reset);
    if (listingId) {
        await authTestEndpoint('Check Express Eligibility', 'GET', `/express/eligibility?listingId=${listingId}`);
        await authTestEndpoint('Toggle Express Status', 'POST', '/express/toggle', {
            listingId: listingId,
            enabled: true
        });
    } else {
        console.log(colors.yellow + "⚠ Skipping Express tests (No Listing ID)" + colors.reset);
    }

    // --- 18. Storefront ---
    console.log("\n" + colors.blue + "--- Testing Storefront ---" + colors.reset);
    // Use the seller handle from profile creation if available
    const handle = (onboardingResult && (onboardingResult.handle || onboardingResult.data?.handle)) || 'test-seller';
    await authTestEndpoint('Get Storefront Profile', 'GET', `/storefront/${handle}`);

    // --- 19. Contracts ---
    console.log("\n" + colors.blue + "--- Testing Contracts ---" + colors.reset);
    if (creatorId) {
        const contractRes = await authTestEndpoint('Create Contract', 'POST', '/contract', {
            title: "Standard Service Agreement",
            content: "Draft content...",
            termLabel: "Monthly retainer",
            startDate: new Date().toISOString(), // Valid date
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // +30 days
            teamId: teamId,
            creatorId: creatorId,
            escrowBudget: 500,
            commissionRate: 5,
            killFeePercent: 10,
            terminationPolicy: "standard-30-day"
        });
        if (contractRes && (contractRes.id || contractRes.data?.id)) {
            await authTestEndpoint('Get Contract', 'GET', `/contract/${contractRes.id || contractRes.data.id}`);
        }
    } else {
        console.log(colors.yellow + "⚠ Skipping Contract tests (No Creator ID)" + colors.reset);
    }

    // --- 20. Import ---
    console.log("\n" + colors.blue + "--- Testing Import ---" + colors.reset);
    console.log(colors.yellow + "⚠ Skipping CSV Import (Manual field check: requires multipart form)" + colors.reset);

    console.log('\nTests completed.');
}

if (typeof fetch === "undefined") {
    // Polyfill for older Node if necessary, though ideally we run with 'node' v18+ 
    // or install node-fetch.
    // Providing a hint if it fails.
}

runTests();
