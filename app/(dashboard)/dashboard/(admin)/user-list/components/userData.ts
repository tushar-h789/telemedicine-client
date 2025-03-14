
// Define interfaces for different data types
export interface ConsumerData {
    id: string;
    orderId: string;
    profile: string;
    profileType: string;
    name: string;
    date: string;
    assignedCoach: string;
    serviceNo: string;
    cost: string;
    location: string;
    more: string;
}

export interface CoachData {
    id: string;
    orderId: string;
    profile: string;
    name: string;
    type: string;
    date: string;
    serviceNo: string;
    cost: string;
    location: string;
    more: string;
}

export const consumersData = [
    {
        id: "01",
        orderId: "#FUP121312424",
        profile: "/Ellipse.png",
        profileType: "Doctor",
        name: "Isagi Yoichi",
        date: "25 Jan 2023",
        assignedCoach: "Marvin McKinney",
        serviceNo: "05",
        cost: "$310K",
        location: "Bangladesh",
        more: "View"
    },
    {
        id: "02",
        orderId: "#ECG121312424",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Leonardo Decaprio",
        date: "14 Feb 2023",
        assignedCoach: "Annette Black",
        serviceNo: "03",
        cost: "$290K",
        location: "India",
        more: "View"
    },
    {
        id: "03",
        orderId: "#ZXP121312425",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Mikasa Ackerman",
        date: "08 Mar 2023",
        assignedCoach: "Cameron Williamson",
        serviceNo: "08",
        cost: "$510K",
        location: "Japan",
        more: "View"
    },
    {
        id: "04",
        orderId: "#TYN121312426",
        profile: "/Ellipse.png",
        profileType: "Psychologist",
        name: "Naruto Uzumaki",
        date: "21 Apr 2023",
        assignedCoach: "Brooklyn Simmons",
        serviceNo: "06",
        cost: "$420K",
        location: "USA",
        more: "View"
    },
    {
        id: "05",
        orderId: "#MNO121312427",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Sasuke Uchiha",
        date: "17 May 2023",
        assignedCoach: "Leslie Alexander",
        serviceNo: "02",
        cost: "$340K",
        location: "UK",
        more: "View"
    },
    {
        id: "06",
        orderId: "#QWE121312428",
        profile: "/Ellipse.png",
        profileType: "Doctor",
        name: "Goku Son",
        date: "30 Jun 2023",
        assignedCoach: "Ronald Richards",
        serviceNo: "09",
        cost: "$720K",
        location: "France",
        more: "View"
    },
    {
        id: "07",
        orderId: "#ASD121312429",
        profile: "/Ellipse.png",
        profileType: "Coach",
        name: "Vegeta Prince",
        date: "11 Jul 2023",
        assignedCoach: "Kristin Watson",
        serviceNo: "07",
        cost: "$610K",
        location: "Germany",
        more: "View"
    },
    {
        id: "08",
        orderId: "#ZXC121312430",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Luffy D. Monkey",
        date: "22 Aug 2023",
        assignedCoach: "Dianne Russell",
        serviceNo: "04",
        cost: "$230K",
        location: "Brazil",
        more: "View"
    },
    {
        id: "09",
        orderId: "#PLM121312431",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Zoro Roronoa",
        date: "05 Sep 2023",
        assignedCoach: "Jane Cooper",
        serviceNo: "10",
        cost: "$560K",
        location: "Spain",
        more: "View"
    },
    {
        id: "10",
        orderId: "#XCV121312432",
        profile: "/Ellipse.png",
        profileType: "Psychologist",
        name: "Sanji Vinsmoke",
        date: "18 Oct 2023",
        assignedCoach: "Wade Warren",
        serviceNo: "11",
        cost: "$330K",
        location: "Italy",
        more: "View"
    },
    {
        id: "11",
        orderId: "#JKL121312433",
        profile: "/Ellipse.png",
        profileType: "Doctor",
        name: "Hinata Shoyo",
        date: "02 Nov 2023",
        assignedCoach: "Ralph Edwards",
        serviceNo: "12",
        cost: "$280K",
        location: "Australia",
        more: "View"
    },
    {
        id: "12",
        orderId: "#QAZ121312434",
        profile: "/Ellipse.png",
        profileType: "Coach",
        name: "Ken Kaneki",
        date: "13 Dec 2023",
        assignedCoach: "Esther Howard",
        serviceNo: "13",
        cost: "$450K",
        location: "Canada",
        more: "View"
    },
    {
        id: "13",
        orderId: "#WSX121312435",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Levi Ackerman",
        date: "07 Jan 2024",
        assignedCoach: "Jacob Jones",
        serviceNo: "14",
        cost: "$600K",
        location: "Mexico",
        more: "View"
    },
    {
        id: "14",
        orderId: "#EDC121312436",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Shanks Red",
        date: "25 Feb 2024",
        assignedCoach: "Courtney Henry",
        serviceNo: "15",
        cost: "$700K",
        location: "South Africa",
        more: "View"
    },
    {
        id: "15",
        orderId: "#TGB121312437",
        profile: "/Ellipse.png",
        profileType: "Psychologist",
        name: "Todoroki Shoto",
        date: "10 Mar 2024",
        assignedCoach: "Albert Flores",
        serviceNo: "16",
        cost: "$370K",
        location: "Russia",
        more: "View"
    },
    {
        id: "16",
        orderId: "#YHN121312438",
        profile: "/Ellipse.png",
        profileType: "Doctor",
        name: "Eren Yeager",
        date: "29 Apr 2024",
        assignedCoach: "Deborah Green",
        serviceNo: "17",
        cost: "$620K",
        location: "Argentina",
        more: "View"
    },
    {
        id: "17",
        orderId: "#UJM121312439",
        profile: "/Ellipse.png",
        profileType: "Coach",
        name: "Gojo Satoru",
        date: "05 May 2024",
        assignedCoach: "Howard Tucker",
        serviceNo: "18",
        cost: "$890K",
        location: "Thailand",
        more: "View"
    },
    {
        id: "18",
        orderId: "#IKL121312440",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Kakashi Hatake",
        date: "14 Jun 2024",
        assignedCoach: "Nancy Wilson",
        serviceNo: "19",
        cost: "$450K",
        location: "Egypt",
        more: "View"
    },
    {
        id: "19",
        orderId: "#OLP121312441",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Ryomen Sukuna",
        date: "30 Jul 2024",
        assignedCoach: "Derek James",
        serviceNo: "20",
        cost: "$910K",
        location: "Greece",
        more: "View"
    }
];


// Sample data for coaches
export const coachesData = [
    {
        id: "01",
        orderId: "#COACH121312434",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Daniel Carter",
        type: "Cardio Trainer",
        date: "25 Feb 2024",
        serviceNo: "05",
        cost: "$520K",
        location: "Norway",
        more: "View"
    },
    {
        id: "02",
        orderId: "#COACH121312435",
        profile: "/Ellipse.png",
        profileType: "Doctor",
        name: "Sophia Adams",
        type: "Wellness Coach",
        date: "10 Mar 2024",
        serviceNo: "14",
        cost: "$490K",
        location: "Denmark",
        more: "View"
    },
    {
        id: "03",
        orderId: "#COACH121312436",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Ethan Harris",
        type: "Strength Coach",
        date: "08 Apr 2024",
        serviceNo: "09",
        cost: "$530K",
        location: "Belgium",
        more: "View"
    },
    {
        id: "04",
        orderId: "#COACH121312437",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Ava Robinson",
        type: "Yoga Instructor",
        date: "12 May 2024",
        serviceNo: "11",
        cost: "$480K",
        location: "Switzerland",
        more: "View"
    },
    {
        id: "05",
        orderId: "#COACH121312438",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Liam Walker",
        type: "Fitness Coach",
        date: "18 Jun 2024",
        serviceNo: "10",
        cost: "$560K",
        location: "Finland",
        more: "View"
    },
    {
        id: "06",
        orderId: "#COACH121312439",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Isabella Lewis",
        type: "Nutrition Coach",
        date: "20 Jul 2024",
        serviceNo: "08",
        cost: "$470K",
        location: "Ireland",
        more: "View"
    },
    {
        id: "07",
        orderId: "#COACH121312440",
        profile: "/Ellipse.png",
        profileType: "Psychologist",
        name: "Noah Hall",
        type: "Life Coach",
        date: "25 Aug 2024",
        serviceNo: "07",
        cost: "$450K",
        location: "New Zealand",
        more: "View"
    },
    {
        id: "08",
        orderId: "#COACH121312441",
        profile: "/Ellipse.png",
        profileType: "Doctor",
        name: "Mia Allen",
        type: "Health Coach",
        date: "05 Sep 2024",
        serviceNo: "12",
        cost: "$490K",
        location: "Brazil",
        more: "View"
    },
    {
        id: "09",
        orderId: "#COACH121312442",
        profile: "/Ellipse.png",
        profileType: "Coach",
        name: "Benjamin Wright",
        type: "Sports Coach",
        date: "13 Oct 2024",
        serviceNo: "06",
        cost: "$500K",
        location: "Argentina",
        more: "View"
    },
    {
        id: "10",
        orderId: "#COACH121312443",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Charlotte King",
        type: "Personal Trainer",
        date: "22 Nov 2024",
        serviceNo: "15",
        cost: "$530K",
        location: "Mexico",
        more: "View"
    },
    {
        id: "11",
        orderId: "#COACH121312444",
        profile: "/Ellipse.png",
        profileType: "Coach",
        name: "Lucas Scott",
        type: "Cardio Trainer",
        date: "05 Dec 2024",
        serviceNo: "09",
        cost: "$540K",
        location: "Portugal",
        more: "View"
    },
    {
        id: "12",
        orderId: "#COACH121312445",
        profile: "/Ellipse.png",
        profileType: "Doctor",
        name: "Amelia Green",
        type: "Wellness Coach",
        date: "15 Jan 2025",
        serviceNo: "10",
        cost: "$460K",
        location: "South Africa",
        more: "View"
    },
    {
        id: "13",
        orderId: "#COACH121312446",
        profile: "/Ellipse.png",
        profileType: "Nutritionist",
        name: "Henry Baker",
        type: "Yoga Instructor",
        date: "28 Feb 2025",
        serviceNo: "13",
        cost: "$520K",
        location: "India",
        more: "View"
    },
    {
        id: "14",
        orderId: "#COACH121312447",
        profile: "/Ellipse.png",
        profileType: "Gym Trainer",
        name: "Emma Campbell",
        type: "Strength Coach",
        date: "12 Mar 2025",
        serviceNo: "07",
        cost: "$550K",
        location: "Japan",
        more: "View"
    }
];

