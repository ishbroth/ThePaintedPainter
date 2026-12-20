// How many approved painters a market needs before Mystery Painter jobs stay inside the network.
//
// A market is the 50-mile service radius around the customer's ZIP. While it has FEWER than this many approved (real, not demonstration)
// painters, a Mystery Painter job is offered to the painters there AND outside painting companies in the area are invited to claim it
// at the same time (outreach-painters), so the network can grow where it is thin. From this many painters on, a Mystery job goes to the
// network only, and outside invitations go out just when nobody is in range or every painter offered the job declines.
//
// Change the number here, then deploy submit-quote-claim.
export const MARKET_NETWORK_TARGET = 10

export const marketNeedsPainters = (paintersInMarket: number): boolean => paintersInMarket < MARKET_NETWORK_TARGET
