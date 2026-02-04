import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-dark-950 opacity-90" />
        <motion.div
          className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary-500/10 filter blur-3xl"
          style={{ y, opacity }}
        />
        <motion.div
          className="absolute -bottom-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-secondary-500/10 filter blur-3xl"
          style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]), opacity }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            My journey in the world of digital creation and the skills I've acquired along the way.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Bio section */}
          <motion.div 
            className="lg:col-span-3 glass rounded-xl p-6 md:p-8"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-display font-bold mb-4">Who I Am</h3>
            <p className="text-white/80 mb-4 leading-relaxed">
              Experienced Data Engineer with 4+ years of experience in designing and building scalable data pipelines and cloud-based infrastructures. Skilled in real-time and batch processing of high-volume data across AWS, GCP, and Snowflake. Experienced in optimizing analytics workloads, improving query performance, and reducing operational costs. Passionate about transforming complex data into actionable business insights.
            </p>
            <p className="text-white/80 mb-4 leading-relaxed">
              Proficient in developing machine learning solutions for fraud detection, credit risk evaluation, and recommendation systems. Hands-on expertise with TensorFlow, PyTorch, Scikit-learn, and MLflow for model deployment and monitoring. Led cross-functional projects with product and ML teams to deliver high-precision, data-driven outcomes. Mentored junior engineers to enhance team productivity and technical capabilities.
            </p>
            <p className="text-white/80 leading-relaxed">
              Strong background in end-to-end ETL pipeline development, data modeling, and orchestration using Airflow, dbt, AWS Glue, and SQL. Experienced in building interactive dashboards with Tableau, Power BI, and Looker to enable real-time decision-making. Skilled in cloud migrations, CI/CD automation, and infrastructure provisioning using Terraform and Docker. Adept at streamlining workflows and delivering scalable, high-performance data solutions.
            </p>
          </motion.div>

          {/* Timeline section */}
          <motion.div 
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass rounded-xl p-6">
              <div className="flex items-start mb-4">
                <div className="bg-primary-500/20 p-3 rounded-lg mr-4">
                  <Briefcase className="h-6 w-6 text-primary-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Data Engineer</h4>
                  <div className="flex flex-wrap items-center justify-between text-white/60 text-sm gap-x-20">
                    <span>January 2024 – Present</span>
                    <span className="ml-auto">Airbnb</span>
                  </div>
                </div>
              </div>
              <p className="text-white/80">
                Built scalable data pipelines and infrastructure to enable real-time analytics, ML deployment, and cost-efficient insights.
              </p>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-start mb-4">
                <div className="bg-secondary-500/20 p-3 rounded-lg mr-4">
                  <Briefcase className="h-6 w-6 text-secondary-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Data Engineer</h4>
                  <div className="flex flex-wrap items-center justify-between text-white/60 text-sm gap-x-20">
                    <span>January 2021 – July 2023</span>
                    <span className="ml-auto">IBM</span>
                  </div>
                </div>
              </div>
              <p className="text-white/80">
                Built end-to-end ETL pipelines and ML solutions to enable real-time fraud detection and faster financial insights.
              </p>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-start mb-4">
                <div className="bg-accent-500/20 p-3 rounded-lg mr-4">
                  <GraduationCap className="h-6 w-6 text-accent-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Master of Science in Computer Science</h4>
                  <div className="flex flex-wrap items-center justify-between text-white/60 text-sm gap-x-20">
                    <span>August 2023 - May 2025</span>
                    <span className="ml-auto">University of Missouri</span>
                  </div>
                </div>
              </div>
              <p className="text-white/80">
                Completed advanced studies in computer science, focusing on data technologies and software development.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;