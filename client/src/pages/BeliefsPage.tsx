import React from 'react';
import { BookOpenIcon, HeartIcon, PlusIcon, BuildingLibraryIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const BeliefsPage: React.FC = () => {
  const doctrinalStatements = [
    {
      title: "The Authority of Scripture",
      icon: BookOpenIcon,
      color: "text-biblical-blue",
      bgColor: "bg-biblical-blue",
      statement: "We believe the Bible is the inspired, infallible, and inerrant Word of God. It is our final authority for faith and practice, sufficient for all matters of life and godliness.",
      scriptures: [
        "2 Timothy 3:16-17 - All Scripture is inspired by God and profitable for teaching, for reproof, for correction, for training in righteousness",
        "2 Peter 1:20-21 - No prophecy of Scripture is a matter of one's own interpretation, for no prophecy was ever made by an act of human will",
        "Psalm 119:105 - Your word is a lamp to my feet and a light to my path"
      ]
    },
    {
      title: "The Trinity",
      icon: HeartIcon,
      color: "text-grace-green",
      bgColor: "bg-grace-green", 
      statement: "We believe in one God eternally existing in three persons: Father, Son, and Holy Spirit. Each person is fully God, yet there is only one God.",
      scriptures: [
        "Matthew 28:19 - Go therefore and make disciples of all the nations, baptizing them in the name of the Father and the Son and the Holy Spirit",
        "2 Corinthians 13:14 - The grace of the Lord Jesus Christ, and the love of God, and the fellowship of the Holy Spirit, be with you all",
        "John 1:1 - In the beginning was the Word, and the Word was with God, and the Word was God"
      ]
    },
    {
      title: "The Deity of Christ",
      icon: PlusIcon,
      color: "text-biblical-purple",
      bgColor: "bg-biblical-purple",
      statement: "We believe Jesus Christ is fully God and fully man, conceived by the Holy Spirit, born of the virgin Mary. He lived a sinless life, died on the cross for our sins, rose bodily from the dead, and ascended to heaven.",
      scriptures: [
        "John 1:14 - And the Word became flesh, and dwelt among us, and we saw His glory, glory as of the only begotten from the Father",
        "Philippians 2:6-7 - Who, although He existed in the form of God, did not regard equality with God a thing to be grasped",
        "1 Corinthians 15:3-4 - For I delivered to you as of first importance what I also received, that Christ died for our sins according to the Scriptures"
      ]
    },
    {
      title: "Salvation by Grace Through Faith",
      icon: HeartIcon,
      color: "text-prayer-gold",
      bgColor: "bg-prayer-gold",
      statement: "We believe salvation is by grace alone through faith alone in Christ alone. It is not by works, but is a free gift from God to all who believe in Jesus Christ as Lord and Savior.",
      scriptures: [
        "Ephesians 2:8-9 - For by grace you have been saved through faith; and that not of yourselves, it is the gift of God; not as a result of works",
        "Romans 3:23-24 - For all have sinned and fall short of the glory of God, being justified as a gift by His grace through the redemption which is in Christ Jesus",
        "John 3:16 - For God so loved the world, that He gave His only begotten Son, that whoever believes in Him shall not perish, but have eternal life"
      ]
    },
    {
      title: "Biblical View of Humanity",
      icon: GlobeAltIcon,
      color: "text-red-600",
      bgColor: "bg-red-600",
      statement: "We believe humans are created in the image of God but have fallen into sin through Adam's disobedience. All people are born with a sinful nature and are in need of salvation through Jesus Christ.",
      scriptures: [
        "Genesis 1:27 - God created man in His own image, in the image of God He created him; male and female He created them",
        "Romans 5:12 - Therefore, just as through one man sin entered into the world, and death through sin, and so death spread to all men",
        "Romans 3:10 - As it is written, 'There is none righteous, not even one'"
      ]
    },
    {
      title: "The Church and Its Mission",
      icon: BuildingLibraryIcon,
      color: "text-biblical-blue",
      bgColor: "bg-biblical-blue",
      statement: "We believe the Church is the body of Christ, composed of all believers. The local church exists to worship God, teach His Word, fellowship together, and evangelize the world.",
      scriptures: [
        "Ephesians 4:11-12 - And He gave some as apostles, and some as prophets, and some as evangelists, and some as pastors and teachers, for the equipping of the saints",
        "Matthew 28:19-20 - Go therefore and make disciples of all the nations, baptizing them in the name of the Father and the Son and the Holy Spirit",
        "Acts 2:42 - They were continually devoting themselves to the apostles' teaching and to fellowship, to the breaking of bread and to prayer"
      ]
    },
    {
      title: "Biblical Eschatology",
      icon: GlobeAltIcon,
      color: "text-biblical-purple",
      bgColor: "bg-biblical-purple",
      statement: "We believe in the personal, visible return of Jesus Christ, the resurrection of the dead, final judgment, and eternal states of heaven and hell. We hold to careful biblical interpretation that recognizes God's distinct programs for Israel and the Church.",
      scriptures: [
        "1 Thessalonians 4:16-17 - For the Lord Himself will descend from heaven with a shout, with the voice of the archangel and with the trumpet of God",
        "Revelation 20:11-15 - Then I saw a great white throne and Him who sat upon it, from whose presence earth and heaven fled away",
        "Romans 11:25-26 - For I do not want you, brethren, to be uninformed of this mystery—that a partial hardening has happened to Israel until the fullness of the Gentiles has come in"
      ]
    }
  ];

  const influences = [
    {
      name: "Robert Jeffress",
      description: "Clear biblical teaching with practical application",
      emphasis: "Uncompromising biblical truth delivered with clarity and conviction"
    },
    {
      name: "Timothy Keller", 
      description: "Gospel-centered approach to Christian living",
      emphasis: "Connecting every aspect of life to the transforming power of the gospel"
    },
    {
      name: "John Nelson Darby",
      description: "Careful biblical interpretation and hermeneutics",
      emphasis: "Proper division of Scripture recognizing God's distinct programs"
    },
    {
      name: "David Jeremiah",
      description: "Expository preaching with prophetic awareness",
      emphasis: "Faithful exposition of God's Word with attention to biblical prophecy"
    },
    {
      name: "William MacDonald",
      description: "Clear biblical exposition with practical discipleship",
      emphasis: "Sound doctrine applied to everyday Christian living"
    },
    {
      name: "Alex Strauch",
      description: "Biblical church principles and leadership",
      emphasis: "New Testament patterns for church life and biblical eldership"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Beliefs</h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Founded on the unchanging truth of God's Word, our doctrinal statement reflects 
            historic, evangelical Christianity. We believe the Bible is our final authority 
            for all matters of faith and practice.
          </p>
        </div>

        {/* Core Gospel Statement */}
        <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-6 border-l-4 border-biblical-blue">
          <h2 className="text-2xl font-bold text-biblical-blue mb-4">The Gospel Message</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            <strong>The Good News:</strong> God loves you and has a wonderful plan for your life. 
            But sin has separated all people from God. Jesus Christ, God's only Son, died on the 
            cross and rose from the dead to pay the penalty for our sin. Through faith in Jesus 
            Christ alone, you can receive forgiveness and eternal life as a free gift from God.
          </p>
          <div className="bg-white rounded-md p-4">
            <p className="font-scripture text-biblical-blue text-lg italic">
              "For God so loved the world, that He gave His only begotten Son, that whoever 
              believes in Him shall not perish, but have eternal life."
            </p>
            <p className="text-sm text-gray-600 mt-2">- John 3:16 (NASB)</p>
          </div>
        </div>
      </div>

      {/* Doctrinal Statements */}
      <div className="space-y-8 mb-12">
        {doctrinalStatements.map((doctrine, index) => {
          const IconComponent = doctrine.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className={`${doctrine.bgColor} p-3 rounded-lg mr-4`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">{doctrine.title}</h2>
                </div>
                
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {doctrine.statement}
                </p>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    Biblical Foundation:
                  </h3>
                  {doctrine.scriptures.map((scripture, scriptureIndex) => (
                    <div key={scriptureIndex} className="bg-gray-50 rounded-lg p-4">
                      <p className="font-scripture text-gray-700">
                        {scripture}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Biblical Influences */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Biblical Influences & Teaching Approach
        </h2>
        <p className="text-lg text-gray-600 text-center mb-8 max-w-4xl mx-auto">
          Our platform reflects the teaching and theological emphases of faithful biblical 
          expositors who have remained committed to the authority of Scripture and sound doctrine.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {influences.map((influence, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-biblical-blue mb-2">
                {influence.name}
              </h3>
              <p className="text-gray-700 mb-3 font-medium">
                {influence.description}
              </p>
              <p className="text-sm text-gray-600 italic">
                {influence.emphasis}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Commitment Statement */}
      <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-8 mt-8">
        <h2 className="text-2xl font-bold text-center text-biblical-blue mb-4">
          Our Commitment
        </h2>
        <p className="text-center text-gray-700 max-w-4xl mx-auto leading-relaxed">
          We are committed to maintaining theological fidelity while fostering an atmosphere 
          of grace and encouragement. Every feature of this platform is designed to point 
          users to Christ and His Word, promoting spiritual growth rooted in biblical truth 
          and expressed through authentic Christian community.
        </p>
      </div>
    </div>
  );
};

export default BeliefsPage;