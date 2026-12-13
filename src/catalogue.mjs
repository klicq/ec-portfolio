// Build-time catalogue. A scene couples an actual capture with its operational context.
const scene = (image, alt, title, text) => ({ image, alt, title, text })
const local = 'React and TypeScript with Vite. Records persist in localStorage in one browser.'
export const projects = [
  {
    repo: 'Fabrion',
    slug: 'factory-control',
    title: 'Factory Control',
    category: 'operations',
    discipline: 'Manufacturing & quality',
    layout: 'inspection',
    lenses: [
      {
        image: 'plant',
        box: [148, 399, 404, 134],
        title: 'Production by line',
        text: 'Precision Turning has completed 84% of plan. CNC Machining is at 53%. A planner can narrow the order list to the line that needs attention.',
      },
      {
        image: 'plant',
        box: [562, 190, 222, 155],
        title: 'Equipment status',
        text: 'Ten of sixteen machines are running. The chart distinguishes a planned maintenance stop from idle or offline equipment.',
      },
    ],
    demo: null,
    summary: 'Track production against plan and follow a failed inspection through to a verified fix.',
    roles: 'Production planners, inspectors and quality engineers',
    problem:
      'A batch can meet its production target and still fail inspection. The factory needs a way to trace rejected parts back to an order and forward to the person responsible for the fix.',
    architecture: local + ' Linked orders, inspections, non-conformance reports and actions share a store.',
    limits: 'Machine readings are illustrative. There is no sensor feed or shared factory database.',
    cover: scene(
      'plant',
      'Production output, machine status and quality measures for four factory lines',
      'The production floor',
      'The command centre compares planned and actual output with first-pass yield. Machine details lead to maintenance history, while supplier records surface open defects.',
    ),
    story: 'When a part fails inspection',
    steps: [
      scene(
        'orders',
        'Production orders with planned quantities, completion bars and due dates',
        'Find the batch',
        'A planner can filter orders by line, see which are on hold and record completed units. Each order brings together the associated inspections and quality issues.',
      ),
      scene(
        'failed',
        'Hydraulic valve inspection with two rejected parts and a linked report action',
        'Isolate the failure',
        'An inspector accepts 58 of 60 valve assemblies and rejects two. Opening a non-conformance report carries the order, supplier and rejected quantity into the investigation.',
      ),
      scene(
        'defect',
        'A non-conformance record with root cause, containment and workflow controls',
        'Assign the investigation',
        'The defect register covers material, dimensional and documentation issues. Engineers record containment and root cause, then assign corrective work with an owner and deadline.',
      ),
      scene(
        'correct',
        'Action register showing completed and verified work separately',
        'Verify the fix',
        'A completed task still needs a verification result. The system checks every mandatory action before letting the engineer close the report.',
      ),
    ],
    insight: 'What counts as closed?',
    detail:
      'A technician can finish a repair before an engineer has checked the result. Try closing this report at each stage to see how the factory keeps those decisions separate.',
  },
  {
    repo: 'Opervia',
    slug: 'field-dispatch',
    title: 'Field Dispatch',
    category: 'operations',
    discipline: 'Field service & scheduling',
    layout: 'dispatch',
    lenses: [
      {
        image: 'field',
        box: [155, 377, 305, 137],
        title: 'Today’s schedule',
        text: 'One visit still needs an assignment. Dispatchers can compare available slots before booking a technician.',
      },
      {
        image: 'field',
        box: [551, 179, 230, 184],
        title: 'Job status',
        text: 'The overview separates new jobs from booked visits. Open the work board to compare individual priorities.',
      },
    ],
    demo: null,
    summary: 'Coordinate service requests, technician schedules and the paperwork that closes each visit.',
    roles: 'Dispatchers, service technicians and office coordinators',
    problem:
      'An urgent call changes the day’s schedule. Dispatch needs to know which technician has time, which equipment is on site and what the last visit involved.',
    architecture: local + ' Work orders reference customers, technicians and equipment by ID.',
    limits: 'The calendar and printouts use local records. Changes do not sync to technicians’ devices.',
    cover: scene(
      'field',
      'Service activity, job status, daily visits and upcoming maintenance',
      'Service overview',
      'From the overview, dispatch can open unassigned jobs, check the day’s schedule and spot equipment due for maintenance. Customer records link visits and equipment, with a separate quotation register for pricing.',
    ),
    story: 'From call to service report',
    steps: [
      scene(
        'board',
        'Work order board grouped by service status and priority',
        'Triage',
        'The same requests appear in a sortable table and a status board. Urgent work stands out even before a dispatcher opens the job.',
      ),
      scene(
        'week',
        'A week of scheduled visits grouped by technician',
        'Plan the week',
        'Each row represents a technician. Compare open time across the team, then move between weeks to find a slot for a planned inspection.',
      ),
      scene(
        'schedule',
        'New work order editor with site, technician, time, duration and tasks',
        'Book a visit',
        'The dispatcher selects a customer and equipment, then adds a start time, duration and checklist. The editor blocks overlapping appointments for the same technician.',
      ),
      scene(
        'visit',
        'Completed ventilation work order showing equipment, tasks and site notes',
        'On site',
        'The work order puts the equipment serial number, site contact, service notes and checklist together. A technician can change the job status from the record.',
      ),
      scene(
        'report',
        'Printable service report for the completed ventilation inspection',
        'Handover',
        'The report draws on the visit record, including the assigned technician, equipment and service notes. The office can print it without retyping the job.',
      ),
    ],
    insight: 'Can the team fit in one more call?',
    detail:
      'The scheduling check compares time intervals. Two jobs can start at different times and still conflict. Completed and cancelled visits are excluded, and editing a booking never makes it conflict with itself.',
  },
  {
    repo: 'Stockora',
    slug: 'stock-ledger',
    title: 'Stock Ledger',
    category: 'operations',
    discipline: 'Inventory & procurement',
    layout: 'receipt',
    lenses: [
      {
        image: 'stores',
        box: [161, 206, 408, 185],
        title: 'Inventory movement',
        text: 'Compare incoming and outgoing units, then find the transaction behind a change in the movement log.',
      },
      {
        image: 'stores',
        box: [581, 206, 198, 185],
        title: 'Stock composition',
        text: 'The total inventory value is broken down by category. Filtering by site gives the buyer a more local view.',
      },
    ],
    demo: null,
    summary: 'Follow stock from a supplier’s delivery to a warehouse balance and a customer reservation.',
    roles: 'Buyers, warehouse teams and sales coordinators',
    problem:
      'A supplier delivers a third of an order. Purchasing needs to chase the balance, the warehouse needs an accurate count and sales needs to know what it can promise.',
    architecture:
      local +
      ' Inventory transactions update per-site balances and append movement records. Money uses integer cents.',
    limits:
      'Stock is local to this browser. There are no live supplier, carrier or accounting connections.',
    cover: scene(
      'stores',
      'Warehouse inventory values, reorder alerts and inbound and outbound quantities',
      'A view across sites',
      'The dashboard combines stock levels, reorder alerts and open orders. Selecting one warehouse narrows the view. Transfers shift stock between sites while preserving the combined quantity.',
    ),
    story: 'A delivery in two parts',
    steps: [
      scene(
        'receive',
        'Purchase order PO-260057 for 36 hydraulic hoses destined for Modena',
        '36 ordered',
        'The purchase order names the receiving warehouse and supplier. The full quantity is outstanding, so none of these hoses can be allocated to a sale yet.',
      ),
      scene(
        'twelve',
        'Receipt dialogue with 12 units entered against the order',
        '12 delivered',
        'The operator enters only the units on the dock. The receipt checks the remaining order quantity before accepting the delivery.',
      ),
      scene(
        'partial',
        'Partially received order showing 12 received and 24 outstanding',
        '24 still due',
        'Purchasing can see what remains on the original order. The receipt history keeps the first delivery visible when the rest arrives.',
      ),
      scene(
        'ledger',
        'Movement history showing a positive twelve-unit receipt at Modena for PO-260057',
        'Follow the receipt',
        'The movement log now shows 12 more units in Modena. A reference connects that increase back to the purchase order.',
      ),
      scene(
        'sales',
        'Sales register showing draft orders and confirmed reservations',
        'Reserve before dispatch',
        'A confirmed sale reserves available units. Dispatch reduces physical stock and releases the reservation. Completing the order leaves the balance alone.',
      ),
    ],
    insight: 'What can sales promise?',
    detail:
      'Available stock is the physical count less current reservations. The same rule protects committed units when another warehouse requests a transfer or a stock count needs adjusting.',
  },
  {
    repo: 'Docriva',
    slug: 'document-desk',
    title: 'Document Desk',
    category: 'operations',
    discipline: 'Document processing & approvals',
    layout: 'documents',
    lenses: [
      {
        image: 'approve',
        box: [157, 382, 306, 68],
        title: 'Approval controls',
        text: 'An approver can ask the reviewer for a correction, reject with a reason or approve a checked record.',
      },
      {
        image: 'paper',
        box: [521, 275, 259, 174],
        title: 'Document categories',
        text: 'Each category has its own fields and checks. Switch templates to change what the reviewer needs to confirm.',
      },
    ],
    demo: null,
    summary:
      'Turn incoming files into checked business records with a review queue and an approval history.',
    roles: 'Accounts teams, document reviewers and approvers',
    problem:
      'A supplier invoice might have the wrong total, a missing order reference or a number already used. Reviewers need to catch these details before handing the invoice to an approver.',
    architecture:
      'React, TypeScript and Vite. PDF.js reads selectable text. IndexedDB holds files and localStorage holds metadata and templates.',
    limits:
      'Extraction uses label rules. Scans need manual entry. There is no OCR or AI. Eight of the forty sample records include generated PDFs.',
    cover: scene(
      'paper',
      'Document workload, category mix, processing history and upcoming expirations',
      'The review desk',
      'The overview separates documents that need a decision from those already processed. The library can search supplier names, extracted fields and document text.',
    ),
    story: 'Inside a document check',
    steps: [
      scene(
        'inbox',
        'Incoming files with categories, reviewers and processing status',
        'Receive the file',
        'The inbox accepts PDFs, text files and images. A reviewer can narrow the queue by category, status or validation exception.',
      ),
      scene(
        'templates',
        'Configurable templates for invoices, orders, certificates and other records',
        'Choose the rules',
        'A template describes labels, field types and required values. An invoice needs a purchase order reference, while a certificate needs an expiry date.',
      ),
      scene(
        'extracted',
        'Extracted invoice text beside the structured fields for supplier invoice 1001',
        'Check the figures',
        'Here the source text shows a subtotal of 900 and tax of 198. The reviewer checks the captured fields and the total of 1,098. A duplicate supplier number or inconsistent total blocks approval.',
      ),
      scene(
        'approve',
        'Approval queue with actions to request correction, reject or approve',
        'Make a decision',
        'The approver can return a record for correction, reject it with a reason or accept it. The history records status changes. Reports export approved metadata as CSV or JSON.',
      ),
      scene(
        'expiry',
        'Expiry schedule with overdue items, renewal status and replacement references',
        'Track renewals',
        'For time-sensitive records, the expiry view keeps overdue certificates and approaching renewals visible. A replacement reference connects a renewal to its successor.',
      ),
    ],
    insight: 'What happens to a scan?',
    detail:
      'Selectable text can be matched against template labels. A scanned page needs a human to enter the values. Both paths use the same checks before a record can advance.',
  },
  {
    repo: 'cattocraft',
    slug: 'makers-cart',
    title: 'Maker’s Cart',
    category: 'commerce',
    discipline: 'Custom ordering',
    layout: 'enquiry',
    lenses: [
      {
        image: 'cart',
        box: [545, 9, 248, 179],
        title: 'A selection for the maker',
        text: 'The basket saves the piece, quantity and buyer’s note until the enquiry is ready.',
      },
      {
        image: 'craftlist',
        box: [33, 50, 180, 219],
        title: 'Marmalade Siesta',
        text: 'Collection and mood filters give shoppers two different routes to this handmade figurine.',
      },
    ],
    demo: null,
    summary: 'Collect a buyer’s choices and delivery needs before a maker quotes for handmade work.',
    roles: 'Shoppers and independent makers',
    problem:
      'A handmade piece may need a conversation about availability, timing and price. A shop still needs to capture exactly what the buyer has in mind.',
    architecture:
      'Next.js App Router, React and TypeScript. Localised catalogue data, a cart reducer and browser storage preserve the selection.',
    limits: 'Enquiry confirmation is simulated. No message, payment or reservation reaches a maker.',
    cover: scene(
      'craft',
      'Handmade storefront with the resident cat and illustrated collection entrance',
      'A small art studio',
      'An English and Italian storefront guides customers from the maker’s introduction into a collection of handmade objects.',
    ),
    story: 'A request for the maker',
    steps: [
      scene(
        'craftlist',
        'Figurines in the gallery with collection and personality tags',
        'Browse by personality',
        'Collection, category and mood filters work together. The address holds the selection so a buyer can return to the same set of pieces.',
      ),
      scene(
        'piece',
        'Marmalade Siesta product page with enquiry pricing and quantity',
        'Pick a piece',
        'Marmalade Siesta is priced on enquiry. The product page lets the buyer specify quantity and add a note without suggesting a final price.',
      ),
      scene(
        'cart',
        'Basket drawer with the selected figurine, quantity controls and enquiry action',
        'Keep the details',
        'A basket line keeps the item, its options and its note together. Distinct instructions stay on separate lines. A one-of-a-kind item has a quantity limit of one.',
      ),
      scene(
        'letter',
        'Enquiry review with item details beside destination and preferred arrival date',
        'Prepare the enquiry',
        'The buyer reviews the selection next to destination, preferred arrival date and contact details. Validation checks the request before the local confirmation appears.',
      ),
    ],
    insight: 'When price needs a conversation',
    detail:
      'The cart distinguishes fixed prices, starting prices and items quoted on request. Its summary groups known prices by currency and leaves the open questions for the maker.',
  },
  {
    repo: 'casa velora',
    slug: 'living-catalogue',
    title: 'Living Catalogue',
    category: 'commerce',
    discipline: 'Furniture marketplace',
    layout: 'interiors',
    lenses: [
      {
        image: 'bag',
        box: [539, 4, 255, 161],
        title: 'A specific finish',
        text: 'The buyer chose the natural finish. Other finishes of the same sofa stay on separate lines.',
      },
      {
        image: 'sofas',
        box: [375, 60, 199, 244],
        title: 'The furniture edit',
        text: 'Combine filters for material, price and designer or keep a favourite for a later visit.',
      },
    ],
    demo: null,
    summary: 'Move from a furnished room to a specific finish, a saved selection and a delivery choice.',
    roles: 'Furniture shoppers and design buyers',
    problem:
      'People discover furniture in a room, then buy it by material, colour and size. The shopping experience needs to preserve those details when someone switches language or revisits a shortlist.',
    architecture:
      'Next.js static export with TypeScript, React context, localised data, URL filters and versioned browser state.',
    limits:
      'The catalogue is fictional and uses illustrative stock imagery. Checkout runs in memory with no payment, fulfilment or account service.',
    cover: scene(
      'casa',
      'Italian storefront with an editorial living room and collection link',
      'The room comes first',
      'Room hotspots, designer pages and editorial collections provide several routes into a bilingual catalogue of 24 objects.',
    ),
    story: 'Furnishing a room',
    steps: [
      scene(
        'sofas',
        'English furniture listing with designer, material and colour filters',
        'Narrow the room',
        'A buyer can switch from Italian to English on the same page. Search recognises both languages and filters combine designer, material, price and availability.',
      ),
      scene(
        'finish',
        'Modulo Sofa gallery with three finish choices and availability',
        'Choose a finish',
        'The Modulo Sofa has three finishes. Buyers can compare the gallery, inspect dimensions and care instructions, then save a favourite or select a variant.',
      ),
      scene(
        'bag',
        'Basket showing the natural finish, quantity and standard delivery cost',
        'Keep the variant',
        'The basket identifies this sofa by product and finish. A different finish creates a separate line, so the buyer can adjust one selection without changing the other.',
      ),
      scene(
        'checkout',
        'Checkout with contact and delivery stage and selection summary',
        'Review delivery',
        'The simulated checkout separates contact details, delivery method and final review. The summary carries the basket through the three stages.',
      ),
    ],
    insight: 'How the basket survives a return',
    detail:
      'The store checks saved product IDs, variants and quantities against the catalogue when the buyer returns. Prices, discounts and delivery are calculated in cents. Contact fields stay out of persistent storage.',
  },
].map((project) => ({
  ...project,
  path: '/work/' + project.slug + '/',
  deployment: project.demo
    ? 'Verified public demo'
    : 'Verified locally only. Public deployment unverified.',
  assets: [project.cover, ...project.steps].map(({ image, alt }) => ({
    path: '/screens/' + image + '.webp',
    description: alt,
  })),
}))
